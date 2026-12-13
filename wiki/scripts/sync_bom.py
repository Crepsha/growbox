#!/usr/bin/env python3
"""Sync BOM_Попытка в гроубокс.xlsx and datasheet/*.pdf into wiki/data/bom-data.js."""

from __future__ import annotations

import json
import zipfile
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path
from typing import Any

MAIN_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PKG_REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships"

NS = {"s": MAIN_NS, "r": REL_NS}


def _col_index(cell_ref: str) -> int:
    """Convert Excel cell reference like 'AB12' to 0-based column index."""
    col = 0
    for ch in cell_ref:
        if ch.isalpha():
            col = col * 26 + (ord(ch.upper()) - ord("A") + 1)
        else:
            break
    return max(col - 1, 0)


def _read_shared_strings(zf: zipfile.ZipFile) -> list[str]:
    if "xl/sharedStrings.xml" not in zf.namelist():
        return []
    root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
    strings: list[str] = []
    for si in root.findall(f"{{{MAIN_NS}}}si"):
        text = "".join(el.text or "" for el in si.iter(f"{{{MAIN_NS}}}t"))
        strings.append(text)
    return strings


def _read_sheet_rows(
    zf: zipfile.ZipFile, sheet_path: str, shared_strings: list[str]
) -> list[list[str]]:
    root = ET.fromstring(zf.read(sheet_path))
    rows: list[list[str]] = []
    for row_el in root.findall(".//s:row", NS):
        cells: dict[int, str] = {}
        max_col = -1
        for c_el in row_el.findall("s:c", NS):
            ref = c_el.get("r", "")
            col_idx = _col_index(ref) if ref else (max_col + 1)
            max_col = max(max_col, col_idx)
            cell_type = c_el.get("t")
            if cell_type == "inlineStr":
                val = "".join(el.text or "" for el in c_el.iter(f"{{{MAIN_NS}}}t"))
            else:
                v_el = c_el.find("s:v", NS)
                if v_el is not None and v_el.text is not None:
                    if cell_type == "s":
                        idx = int(v_el.text)
                        val = shared_strings[idx] if 0 <= idx < len(shared_strings) else ""
                    else:
                        val = v_el.text
                else:
                    val = ""
            cells[col_idx] = val.strip()
        if max_col >= 0:
            row = [cells.get(i, "") for i in range(max_col + 1)]
            if any(row):
                rows.append(row)
    return rows


def _get_sheet_paths(zf: zipfile.ZipFile) -> list[tuple[str, str]]:
    wb_root = ET.fromstring(zf.read("xl/workbook.xml"))
    rels_map: dict[str, str] = {}
    if "xl/_rels/workbook.xml.rels" in zf.namelist():
        rels_root = ET.fromstring(zf.read("xl/_rels/workbook.xml.rels"))
        for rel in rels_root.findall(f"{{{PKG_REL_NS}}}Relationship"):
            rel_id = rel.get("Id", "")
            target = rel.get("Target", "").lstrip("/")
            if not target.startswith("xl/"):
                target = f"xl/{target}"
            rels_map[rel_id] = target

    sheets: list[tuple[str, str]] = []
    for idx, sh in enumerate(wb_root.findall(".//s:sheet", NS), start=1):
        name = sh.get("name", f"Sheet {idx}")
        r_id = sh.get(f"{{{REL_NS}}}id", "")
        path = rels_map.get(r_id, f"xl/worksheets/sheet{idx}.xml")
        sheets.append((name, path))
    return sheets


def _categorize_bom_item(name: str, designator: str) -> str:
    low = name.lower()
    if "конденсатор" in low:
        return "Конденсаторы"
    if "резистор" in low:
        return "Резисторы"
    if "разъём" in low or "клеммник" in low:
        return "Разъёмы и клеммники"
    if "транзистор" in low or "mosfet" in low or "диод" in low:
        return "Силовые ключи и диоды"
    if "микроконтроллер" in low or "стабилизатор" in low or "esp32" in low or "ams1117" in low:
        return "Микросхемы и модули"
    if "кнопка" in low or designator.startswith("SW_"):
        return "Кнопки"
    return "Прочее"


def _find_datasheet(text: str, pdf_files: list[Path]) -> str | None:
    low = text.lower()
    rules = [
        ("ams1117", "ams1117"),
        ("ao3400", "ao3400"),
        ("esp32", "esp32"),
        ("sht30", "sht30"),
        ("ss14", "ss14"),
        ("type-c", "usb type c"),
        ("usb type-c", "usb type c"),
        ("резистор", "резисторы"),
    ]
    for keyword, file_substr in rules:
        if keyword in low:
            for pdf in pdf_files:
                if file_substr in pdf.name.lower():
                    return pdf.name
    return None


def _datasheet_meta(filename: str) -> dict[str, str]:
    low = filename.lower()
    if "ams1117" in low:
        return {"title": "AMS1117-3.3", "subtitle": "Линейный стабилизатор 5V → 3.3V (SOT-223)"}
    if "ao3400" in low:
        return {"title": "AO3400A", "subtitle": "N-канальный MOSFET транзистор (SOT-23)"}
    if "esp32" in low:
        return {"title": "ESP32-WROOM-32E", "subtitle": "Документация на модуль ESP32 (справочно)"}
    if "резисторы" in low:
        return {"title": "MD Резисторы 0805 / SMD", "subtitle": "Справочник по SMD-резисторам"}
    if "sht30" in low:
        return {"title": "SHT30-DIS-B", "subtitle": "Цифровой датчик температуры и влажности (I2C)"}
    if "ss14" in low:
        return {"title": "SS14", "subtitle": "Диод Шоттки 1A, 40V (SMA / DO-214AC)"}
    if "usb type c" in low:
        return {"title": "USB Type-C 16-pin", "subtitle": "Разъём USB Type-C Receptacle (USB 2.0, SMT)"}
    return {"title": Path(filename).stem, "subtitle": "PDF-документация"}


def sync() -> None:
    root_dir = Path(__file__).resolve().parents[2]
    xlsx_path = root_dir / "BOM_Попытка в гроубокс.xlsx"
    datasheet_dir = root_dir / "datasheet"
    output_path = root_dir / "wiki" / "data" / "bom-data.js"
    output_path.parent.mkdir(parents=True, exist_ok=True)

    pdf_files = sorted(datasheet_dir.glob("*.pdf"), key=lambda p: p.name.lower())

    bom_items: list[dict[str, Any]] = []
    peripherals: list[dict[str, Any]] = []

    with zipfile.ZipFile(xlsx_path, "r") as zf:
        shared_strings = _read_shared_strings(zf)
        sheets = _get_sheet_paths(zf)

        for idx, (sheet_name, sheet_path) in enumerate(sheets):
            rows = _read_sheet_rows(zf, sheet_path, shared_strings)
            if len(rows) < 2:
                continue
            data_rows = rows[1:]  # skip header

            if idx == 0 or "bom" in sheet_name.lower():
                for row in data_rows:
                    padded = row + [""] * (6 - len(row))
                    num, designator, name, qty_raw, pkg, note = padded[:6]
                    qty = int(qty_raw) if qty_raw.isdigit() else qty_raw
                    ds = _find_datasheet(f"{name} {designator}", pdf_files)
                    bom_items.append(
                        {
                            "num": int(num) if num.isdigit() else num,
                            "designator": designator,
                            "name": name,
                            "qty": qty,
                            "package": pkg,
                            "note": note,
                            "category": _categorize_bom_item(name, designator),
                            "datasheet": ds,
                        }
                    )
            else:
                for row in data_rows:
                    padded = row + [""] * (6 - len(row))
                    num, connector, name, qty_raw, ptype, note = padded[:6]
                    qty = int(qty_raw) if qty_raw.isdigit() else qty_raw
                    ds = _find_datasheet(f"{name} {connector}", pdf_files)
                    peripherals.append(
                        {
                            "num": int(num) if num.isdigit() else num,
                            "connector": connector,
                            "name": name,
                            "qty": qty,
                            "type": ptype,
                            "note": note,
                            "datasheet": ds,
                        }
                    )

    datasheets = []
    for pdf in pdf_files:
        meta = _datasheet_meta(pdf.name)
        size_kb = round(pdf.stat().st_size / 1024, 1)
        datasheets.append(
            {
                "filename": pdf.name,
                "title": meta["title"],
                "subtitle": meta["subtitle"],
                "sizeKb": size_kb,
            }
        )

    total_bom_qty = sum(item["qty"] for item in bom_items if isinstance(item["qty"], int))
    total_periph_qty = sum(item["qty"] for item in peripherals if isinstance(item["qty"], int))

    payload = {
        "generatedAt": datetime.now().strftime("%Y-%m-%d %H:%M"),
        "sourceFile": xlsx_path.name,
        "summary": {
            "bomPositions": len(bom_items),
            "bomTotalComponents": total_bom_qty,
            "peripheralPositions": len(peripherals),
            "peripheralTotalUnits": total_periph_qty,
            "datasheetCount": len(datasheets),
        },
        "bom": bom_items,
        "peripherals": peripherals,
        "datasheets": datasheets,
    }

    js_content = (
        "// Автоматически сгенерировано скриптом wiki/scripts/sync_bom.py\n"
        f"window.WIKI_DATA = {json.dumps(payload, ensure_ascii=False, indent=2)};\n"
    )
    output_path.write_text(js_content, encoding="utf-8")
    print(
        f"Generated {output_path.relative_to(root_dir)}: "
        f"{len(bom_items)} BOM rows ({total_bom_qty} pcs), "
        f"{len(peripherals)} peripherals ({total_periph_qty} pcs), "
        f"{len(datasheets)} datasheets."
    )


if __name__ == "__main__":
    sync()
