// Автоматически сгенерировано скриптом wiki/scripts/sync_bom.py
window.WIKI_DATA = {
  "generatedAt": "2026-12-13 14:37",
  "sourceFile": "BOM_Попытка в гроубокс.xlsx",
  "summary": {
    "bomPositions": 26,
    "bomTotalComponents": 48,
    "peripheralPositions": 10,
    "peripheralTotalUnits": 10,
    "datasheetCount": 7
  },
  "bom": [
    {
      "num": 1,
      "designator": "C_BULK3, C_IN1",
      "name": "Конденсатор керамический 10uF",
      "qty": 2,
      "package": "SMD 0805",
      "note": "Фильтрация и развязка цепей питания",
      "category": "Конденсаторы",
      "datasheet": null
    },
    {
      "num": 2,
      "designator": "C_DEC6, C_IN2, C_OUT2",
      "name": "Конденсатор керамический 0.1uF",
      "qty": 3,
      "package": "SMD 0603",
      "note": "Фильтрация и развязка цепей питания",
      "category": "Конденсаторы",
      "datasheet": null
    },
    {
      "num": 3,
      "designator": "C_EN3",
      "name": "Конденсатор керамический 1uF",
      "qty": 1,
      "package": "SMD 0603",
      "note": "Фильтрация и развязка цепей питания",
      "category": "Конденсаторы",
      "datasheet": null
    },
    {
      "num": 4,
      "designator": "C_OUT1",
      "name": "Конденсатор керамический 22uF",
      "qty": 1,
      "package": "SMD 0805",
      "note": "Фильтрация и развязка цепей питания",
      "category": "Конденсаторы",
      "datasheet": null
    },
    {
      "num": 5,
      "designator": "D_FAN1, D_PUMP1",
      "name": "Диод Шоттки SS14 (1А, 40В)",
      "qty": 2,
      "package": "SMA (DO-214AC)",
      "note": "Защита от ЭДС самоиндукции (вентилятор, помпа)",
      "category": "Силовые ключи и диоды",
      "datasheet": "SS14.pdf"
    },
    {
      "num": 6,
      "designator": "FAN_TACH1, R1, R2, R_BOOT3, R_BOOT4, R_EN3, R_PULL_FAN1, R_PULL_HUMID1, R_PULL_LIGHT1, R_PULL_PUMP1, R_TACH1",
      "name": "Резистор SMD 10k",
      "qty": 11,
      "package": "SMD 0603",
      "note": "Подтягивающие, затворные и токоограничивающие цепи",
      "category": "Резисторы",
      "datasheet": "MD-резисторы-0805.pdf"
    },
    {
      "num": 7,
      "designator": "J1",
      "name": "Разъём питания DC Barrel Jack (RAPC10U)",
      "qty": 1,
      "package": "THT (угловой Barrel Jack)",
      "note": "Вход внешнего блока питания +12V",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 8,
      "designator": "J2",
      "name": "Разъём штыревой PLS-3 (1×3, шаг 2.54 мм)",
      "qty": 1,
      "package": "THT (PLS-3, шаг 2.54 мм)",
      "note": "Подключение внешнего модуля DC-DC 12V → 5V",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 9,
      "designator": "J3",
      "name": "Разъём JST XH 3-pin B3B-XH-A (SOIL)",
      "qty": 1,
      "package": "THT (JST XH 3-pin, 2.50 мм)",
      "note": "Подключение датчика влажности почвы / вентилятора",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 10,
      "designator": "J4",
      "name": "Разъём USB Type-C 16-pin (TYPE-C-31-M-12)",
      "qty": 1,
      "package": "SMD / THT (USB Type-C 16-pin)",
      "note": "Прошивка и отладка ESP32-C3 по USB",
      "category": "Разъёмы и клеммники",
      "datasheet": "USB Type C Receptacle for USB 2.0, SMT Type,\nPCB Top Mount, Horizontal, 16Pin .pdf"
    },
    {
      "num": 11,
      "designator": "J_DOOR1",
      "name": "Разъём JST XH 2-pin B2B-XH-A (DOOR)",
      "qty": 1,
      "package": "THT (JST XH 2-pin, 2.50 мм)",
      "note": "Подключение датчика двери / уровня воды",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 12,
      "designator": "J_FAN1",
      "name": "Разъём JST XH 3-pin B3B-XH-A (FAN)",
      "qty": 1,
      "package": "THT (JST XH 3-pin, 2.50 мм)",
      "note": "Подключение датчика влажности почвы / вентилятора",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 13,
      "designator": "J_HUMID1",
      "name": "Клеммник винтовой 2-pin 5.08 мм (HUMID)",
      "qty": 1,
      "package": "THT (клеммник 2-pin, 5.08 мм)",
      "note": "Подключение силовой нагрузки (помпа, свет, увлажнитель)",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 14,
      "designator": "J_I2C1",
      "name": "Разъём JST XH 4-pin B4B-XH-A (SHT30)",
      "qty": 1,
      "package": "THT (JST XH 4-pin, 2.50 мм)",
      "note": "Подключение датчика SHT30 / модуля часов DS3231",
      "category": "Разъёмы и клеммники",
      "datasheet": "SHT30-DIS-B.pdf"
    },
    {
      "num": 15,
      "designator": "J_I2C2",
      "name": "Разъём JST XH 4-pin B4B-XH-A (DS3231)",
      "qty": 1,
      "package": "THT (JST XH 4-pin, 2.50 мм)",
      "note": "Подключение датчика SHT30 / модуля часов DS3231",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 16,
      "designator": "J_LIGHT1",
      "name": "Клеммник винтовой 2-pin 5.08 мм (LIGHT)",
      "qty": 1,
      "package": "THT (клеммник 2-pin, 5.08 мм)",
      "note": "Подключение силовой нагрузки (помпа, свет, увлажнитель)",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 17,
      "designator": "J_PUMP1",
      "name": "Клеммник винтовой 2-pin 5.08 мм (PUMP)",
      "qty": 1,
      "package": "THT (клеммник 2-pin, 5.08 мм)",
      "note": "Подключение силовой нагрузки (помпа, свет, увлажнитель)",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 18,
      "designator": "J_WATER1",
      "name": "Разъём JST XH 2-pin B2B-XH-A (WATER)",
      "qty": 1,
      "package": "THT (JST XH 2-pin, 2.50 мм)",
      "note": "Подключение датчика двери / уровня воды",
      "category": "Разъёмы и клеммники",
      "datasheet": null
    },
    {
      "num": 19,
      "designator": "Q1, Q2, Q3, Q4",
      "name": "Транзистор MOSFET AO3400A (N-канал)",
      "qty": 4,
      "package": "SOT-23",
      "note": "Силовые ключи управления нагрузкой",
      "category": "Силовые ключи и диоды",
      "datasheet": "AO3400A.pdf"
    },
    {
      "num": 20,
      "designator": "R5, R6",
      "name": "Резистор SMD 5.1K",
      "qty": 2,
      "package": "SMD 0603",
      "note": "Подтягивающие, затворные и токоограничивающие цепи",
      "category": "Резисторы",
      "datasheet": "MD-резисторы-0805.pdf"
    },
    {
      "num": 21,
      "designator": "R_GATE_FAN1, R_GATE_HUMID1, R_GATE_LIGHT1, R_GATE_PUMP1",
      "name": "Резистор SMD 100R",
      "qty": 4,
      "package": "SMD 0603",
      "note": "Подтягивающие, затворные и токоограничивающие цепи",
      "category": "Резисторы",
      "datasheet": "MD-резисторы-0805.pdf"
    },
    {
      "num": 22,
      "designator": "R_SCL1, R_SDA1",
      "name": "Резистор SMD 4.7k",
      "qty": 2,
      "package": "SMD 0603",
      "note": "Подтягивающие, затворные и токоограничивающие цепи",
      "category": "Резисторы",
      "datasheet": "MD-резисторы-0805.pdf"
    },
    {
      "num": 23,
      "designator": "SW_BOOT3",
      "name": "Кнопка тактовая 6×6×4.3 мм (BOOT)",
      "qty": 1,
      "package": "THT 6×6×4.3 мм",
      "note": "Управление загрузкой прошивки и сбросом",
      "category": "Кнопки",
      "datasheet": null
    },
    {
      "num": 24,
      "designator": "SW_EN3",
      "name": "Кнопка тактовая 6×6×4.3 мм (RESET)",
      "qty": 1,
      "package": "THT 6×6×4.3 мм",
      "note": "Управление загрузкой прошивки и сбросом",
      "category": "Кнопки",
      "datasheet": null
    },
    {
      "num": 25,
      "designator": "U2",
      "name": "Стабилизатор напряжения AMS1117-3.3",
      "qty": 1,
      "package": "SOT-223",
      "note": "Понижение 5V → 3.3V для логики и датчиков",
      "category": "Микросхемы и модули",
      "datasheet": "AMS1117-3.3.pdf"
    },
    {
      "num": 26,
      "designator": "U3",
      "name": "Микроконтроллер ESP32-C3-WROOM-02",
      "qty": 1,
      "package": "SMD модуль (ESP32-C3-WROOM-02)",
      "note": "Основной контроллер с Wi-Fi / BLE",
      "category": "Микросхемы и модули",
      "datasheet": "ESP32-WROOM-32E.pdf"
    }
  ],
  "peripherals": [
    {
      "num": 1,
      "connector": "J2",
      "name": "Понижающий DC-DC модуль (12V → 5V, 3A)",
      "qty": 1,
      "type": "Внешний модуль",
      "note": "Подключается к 3-пиновому разъёму J2",
      "datasheet": null
    },
    {
      "num": 2,
      "connector": "J_I2C1",
      "name": "Модуль датчика температуры и влажности SHT30",
      "qty": 1,
      "type": "Внешний модуль I2C",
      "note": "Питание 3.3V, шина I2C",
      "datasheet": "SHT30-DIS-B.pdf"
    },
    {
      "num": 3,
      "connector": "J_I2C2",
      "name": "Модуль часов реального времени DS3231",
      "qty": 1,
      "type": "Внешний модуль I2C",
      "note": "Питание 3.3V, шина I2C",
      "datasheet": null
    },
    {
      "num": 4,
      "connector": "J3",
      "name": "Емкостный датчик влажности почвы v1.2 / v2.0",
      "qty": 1,
      "type": "Внешний датчик",
      "note": "Питание 3.3V, аналоговый выход",
      "datasheet": null
    },
    {
      "num": 5,
      "connector": "J_DOOR1",
      "name": "Датчик открытия двери (магнитный геркон)",
      "qty": 1,
      "type": "Внешний датчик",
      "note": "Сухой контакт на GND",
      "datasheet": null
    },
    {
      "num": 6,
      "connector": "J_WATER1",
      "name": "Датчик уровня воды (поплавковый геркон)",
      "qty": 1,
      "type": "Внешний датчик",
      "note": "Сухой контакт на GND",
      "datasheet": null
    },
    {
      "num": 7,
      "connector": "J_FAN1",
      "name": "Вентилятор обдува 12V (3-pin с тахометром)",
      "qty": 1,
      "type": "Исполнительное устр.",
      "note": "Управление ШИМ через Q3",
      "datasheet": null
    },
    {
      "num": 8,
      "connector": "J_PUMP1",
      "name": "Помпа полива 12V",
      "qty": 1,
      "type": "Исполнительное устр.",
      "note": "Коммутация через Q1",
      "datasheet": null
    },
    {
      "num": 9,
      "connector": "J_LIGHT1",
      "name": "Фитолампа / освещение 12V",
      "qty": 1,
      "type": "Исполнительное устр.",
      "note": "Коммутация через Q2",
      "datasheet": null
    },
    {
      "num": 10,
      "connector": "J_HUMID1",
      "name": "Увлажнитель воздуха 12V",
      "qty": 1,
      "type": "Исполнительное устр.",
      "note": "Коммутация через Q4",
      "datasheet": null
    }
  ],
  "datasheets": [
    {
      "filename": "AMS1117-3.3.pdf",
      "title": "AMS1117-3.3",
      "subtitle": "Линейный стабилизатор 5V → 3.3V (SOT-223)",
      "sizeKb": 92.9
    },
    {
      "filename": "AO3400A.pdf",
      "title": "AO3400A",
      "subtitle": "N-канальный MOSFET транзистор (SOT-23)",
      "sizeKb": 471.1
    },
    {
      "filename": "ESP32-WROOM-32E.pdf",
      "title": "ESP32-WROOM-32E",
      "subtitle": "Документация на модуль ESP32 (справочно)",
      "sizeKb": 1018.9
    },
    {
      "filename": "MD-резисторы-0805.pdf",
      "title": "MD Резисторы 0805 / SMD",
      "subtitle": "Справочник по SMD-резисторам",
      "sizeKb": 1411.0
    },
    {
      "filename": "SHT30-DIS-B.pdf",
      "title": "SHT30-DIS-B",
      "subtitle": "Цифровой датчик температуры и влажности (I2C)",
      "sizeKb": 914.0
    },
    {
      "filename": "SS14.pdf",
      "title": "SS14",
      "subtitle": "Диод Шоттки 1A, 40V (SMA / DO-214AC)",
      "sizeKb": 561.5
    },
    {
      "filename": "USB Type C Receptacle for USB 2.0, SMT Type,\nPCB Top Mount, Horizontal, 16Pin .pdf",
      "title": "USB Type-C 16-pin",
      "subtitle": "Разъём USB Type-C Receptacle (USB 2.0, SMT)",
      "sizeKb": 366.8
    }
  ]
};
