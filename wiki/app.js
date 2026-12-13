(() => {
  const data = window.WIKI_DATA || {
    generatedAt: "—",
    sourceFile: "BOM_Попытка в гроубокс.xlsx",
    summary: {
      bomPositions: 0,
      bomTotalComponents: 0,
      peripheralPositions: 0,
      peripheralTotalUnits: 0,
      datasheetCount: 0,
    },
    bom: [],
    peripherals: [],
    datasheets: [],
  };
  const hotspots = window.BOARD_HOTSPOTS || [];

  const state = {
    activeTab: "bom",
    searchQuery: "",
    categoryFilter: "all",
    mapFilter: "all",
    selectedHotspotId: null,
    highlightedDesignators: [],
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function datasheetHref(filename) {
    return `../datasheet/${encodeURIComponent(filename)}`;
  }

  // Theme management
  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    const iconEl = document.getElementById("theme-icon");
    let saved = null;
    try {
      saved = localStorage.getItem("growbox-wiki-theme");
    } catch (_) {
      saved = null;
    }

    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = saved || (prefersDark ? "dark" : "light");
    applyTheme(initialTheme);

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("growbox-wiki-theme", next);
      } catch (_) {
        // Ignore storage errors on restricted file:// contexts
      }
    });

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      iconEl.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }

  // Summary stats
  function renderSummary() {
    document.getElementById("stat-bom-rows").textContent = data.summary.bomPositions;
    document.getElementById("stat-bom-pcs").textContent = data.summary.bomTotalComponents;
    document.getElementById("stat-periph").textContent = data.summary.peripheralPositions;
    document.getElementById("stat-datasheets").textContent = data.summary.datasheetCount;
    document.getElementById("bom-source").textContent = data.sourceFile;
    document.getElementById("bom-updated").textContent = data.generatedAt;
    document.getElementById("tab-count-bom").textContent = data.bom.length;
    document.getElementById("tab-count-periph").textContent = data.peripherals.length;
  }

  // Interactive Board Map
  function renderHotspots() {
    const layer = document.getElementById("hotspots-layer");
    const filtered = hotspots.filter(
      (h) => state.mapFilter === "all" || h.category === state.mapFilter
    );

    layer.innerHTML = filtered
      .map((h) => {
        const activeClass = h.id === state.selectedHotspotId ? " active" : "";
        return `
          <button
            type="button"
            class="hotspot-pin${activeClass}"
            data-hotspot-id="${escapeHtml(h.id)}"
            data-category="${escapeHtml(h.category)}"
            style="left: ${h.x}%; top: ${h.y}%;"
            title="${escapeHtml(h.label)}"
          >${escapeHtml(h.shortLabel)}</button>
        `;
      })
      .join("");

    layer.querySelectorAll(".hotspot-pin").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-hotspot-id");
        selectHotspot(id);
      });
    });
  }

  function findBomMatches(designators) {
    if (!designators || !designators.length) return [];
    const set = new Set(designators.map((d) => d.toUpperCase()));
    return data.bom.filter((item) => {
      const tokens = item.designator.split(",").map((t) => t.trim().toUpperCase());
      return tokens.some((t) => set.has(t));
    });
  }

  function selectHotspot(id) {
    state.selectedHotspotId = id;
    renderHotspots();

    const spot = hotspots.find((h) => h.id === id);
    const panel = document.getElementById("hotspot-detail");
    if (!spot) return;

    const matches = findBomMatches(spot.designators);
    const dsObj = spot.datasheetHint
      ? data.datasheets.find((d) =>
          d.filename.toLowerCase().includes(spot.datasheetHint.toLowerCase())
        )
      : null;

    const chipsHtml = spot.designators
      .map((d) => `<span class="chip">${escapeHtml(d)}</span>`)
      .join("");

    const matchesHtml = matches.length
      ? `<ul style="margin: 0 0 1rem; padding-left: 1.15rem; font-size: 0.86rem; color: var(--text-muted);">
          ${matches
            .map(
              (m) =>
                `<li><strong>${escapeHtml(m.name)}</strong> (${escapeHtml(m.package)})</li>`
            )
            .join("")}
        </ul>`
      : "";

    panel.innerHTML = `
      <span class="detail-badge">${escapeHtml(spot.categoryName)}</span>
      <h3>${escapeHtml(spot.label)}</h3>
      <p>${escapeHtml(spot.description)}</p>
      <div class="chips-list">${chipsHtml}</div>
      ${matchesHtml}
      <div class="detail-actions">
        <button type="button" class="btn btn-primary" id="jump-to-bom">Показать в таблице BOM</button>
        ${
          dsObj
            ? `<a class="btn btn-outline" href="${datasheetHref(dsObj.filename)}" target="_blank" rel="noopener">📄 ${escapeHtml(dsObj.title)} (PDF)</a>`
            : ""
        }
      </div>
    `;

    document.getElementById("jump-to-bom").addEventListener("click", () => {
      state.activeTab = "bom";
      state.searchQuery = "";
      state.categoryFilter = "all";
      state.highlightedDesignators = spot.designators.map((d) => d.toUpperCase());
      document.getElementById("search-input").value = "";
      syncTabUI();
      populateCategoryFilter();
      renderTable();
      document.getElementById("bom-section").scrollIntoView({ behavior: "smooth" });
    });
  }

  function initMapControls() {
    const toggleMarkers = document.getElementById("toggle-markers");
    const layer = document.getElementById("hotspots-layer");
    toggleMarkers.addEventListener("change", () => {
      layer.classList.toggle("hidden", !toggleMarkers.checked);
    });

    document.querySelectorAll("#map-legend .legend-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll("#map-legend .legend-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.mapFilter = btn.getAttribute("data-map-filter") || "all";
        renderHotspots();
      });
    });
  }

  // BOM & Peripherals Table
  function syncTabUI() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-tab") === state.activeTab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  function populateCategoryFilter() {
    const select = document.getElementById("category-filter");
    const items = state.activeTab === "bom" ? data.bom : data.peripherals;
    const field = state.activeTab === "bom" ? "category" : "type";
    const categories = Array.from(new Set(items.map((i) => i[field]).filter(Boolean)));

    select.innerHTML =
      '<option value="all">Все категории</option>' +
      categories
        .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
        .join("");
    select.value = state.categoryFilter;
  }

  function isRowHighlighted(designatorStr) {
    if (!state.highlightedDesignators.length) return false;
    const set = new Set(state.highlightedDesignators);
    const tokens = designatorStr.split(",").map((t) => t.trim().toUpperCase());
    return tokens.some((t) => set.has(t));
  }

  function renderTable() {
    const thead = document.getElementById("table-head");
    const tbody = document.getElementById("table-body");
    const emptyState = document.getElementById("empty-state");
    const resetBtn = document.getElementById("reset-filters");

    const hasFilters =
      state.searchQuery.trim() !== "" ||
      state.categoryFilter !== "all" ||
      state.highlightedDesignators.length > 0;
    resetBtn.hidden = !hasFilters;

    const q = state.searchQuery.trim().toLowerCase();

    if (state.activeTab === "bom") {
      thead.innerHTML = `
        <tr>
          <th>№</th>
          <th>Поз. обозначение</th>
          <th>Наименование</th>
          <th>Кол-во</th>
          <th>Корпус</th>
          <th>Примечание</th>
          <th>Даташит</th>
        </tr>
      `;

      const filtered = data.bom.filter((item) => {
        const matchCat =
          state.categoryFilter === "all" || item.category === state.categoryFilter;
        const matchSearch =
          !q ||
          item.designator.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.package.toLowerCase().includes(q) ||
          item.note.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      emptyState.hidden = filtered.length > 0;
      tbody.innerHTML = filtered
        .map((item) => {
          const hl = isRowHighlighted(item.designator) ? ' class="row-highlight"' : "";
          const dsLink = item.datasheet
            ? `<a class="pdf-link" href="${datasheetHref(item.datasheet)}" target="_blank" rel="noopener">📄 PDF</a>`
            : "—";
          return `
            <tr${hl}>
              <td>${escapeHtml(item.num)}</td>
              <td class="designator-cell">${escapeHtml(item.designator)}</td>
              <td>${escapeHtml(item.name)}</td>
              <td><span class="qty-badge">${escapeHtml(item.qty)}</span></td>
              <td>${escapeHtml(item.package)}</td>
              <td>${escapeHtml(item.note)}</td>
              <td>${dsLink}</td>
            </tr>
          `;
        })
        .join("");
    } else {
      thead.innerHTML = `
        <tr>
          <th>№</th>
          <th>Разъём</th>
          <th>Наименование модуля / периферии</th>
          <th>Кол-во</th>
          <th>Тип</th>
          <th>Примечание</th>
          <th>Даташит</th>
        </tr>
      `;

      const filtered = data.peripherals.filter((item) => {
        const matchCat =
          state.categoryFilter === "all" || item.type === state.categoryFilter;
        const matchSearch =
          !q ||
          item.connector.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q) ||
          item.note.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      emptyState.hidden = filtered.length > 0;
      tbody.innerHTML = filtered
        .map((item) => {
          const dsLink = item.datasheet
            ? `<a class="pdf-link" href="${datasheetHref(item.datasheet)}" target="_blank" rel="noopener">📄 PDF</a>`
            : "—";
          return `
            <tr>
              <td>${escapeHtml(item.num)}</td>
              <td class="designator-cell">${escapeHtml(item.connector)}</td>
              <td>${escapeHtml(item.name)}</td>
              <td><span class="qty-badge">${escapeHtml(item.qty)}</span></td>
              <td>${escapeHtml(item.type)}</td>
              <td>${escapeHtml(item.note)}</td>
              <td>${dsLink}</td>
            </tr>
          `;
        })
        .join("");
    }
  }

  function initTableControls() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.getAttribute("data-tab") || "bom";
        state.categoryFilter = "all";
        state.highlightedDesignators = [];
        syncTabUI();
        populateCategoryFilter();
        renderTable();
      });
    });

    const searchInput = document.getElementById("search-input");
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      state.highlightedDesignators = [];
      renderTable();
    });

    const catSelect = document.getElementById("category-filter");
    catSelect.addEventListener("change", () => {
      state.categoryFilter = catSelect.value;
      renderTable();
    });

    document.getElementById("reset-filters").addEventListener("click", () => {
      state.searchQuery = "";
      state.categoryFilter = "all";
      state.highlightedDesignators = [];
      searchInput.value = "";
      catSelect.value = "all";
      renderTable();
    });
  }

  // Datasheets grid
  function renderDatasheets() {
    const grid = document.getElementById("datasheets-grid");
    grid.innerHTML = data.datasheets
      .map(
        (ds) => `
        <article class="card ds-card">
          <div>
            <h3>${escapeHtml(ds.title)}</h3>
            <p>${escapeHtml(ds.subtitle)}</p>
          </div>
          <div class="ds-footer">
            <span>${escapeHtml(ds.sizeKb)} КБ · PDF</span>
            <a class="pdf-link" href="${datasheetHref(ds.filename)}" target="_blank" rel="noopener">Открыть PDF ↗</a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Lightbox
  function initLightbox() {
    const dialog = document.getElementById("image-lightbox");
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");

    document.querySelectorAll("[data-zoom-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const src = trigger.getAttribute("data-zoom-src");
        const text = trigger.getAttribute("data-zoom-caption") || "";
        img.src = src;
        img.alt = text;
        caption.textContent = text;
        dialog.showModal();
      });
    });

    closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  }

  // Init
  initTheme();
  renderSummary();
  initMapControls();
  renderHotspots();
  initTableControls();
  populateCategoryFilter();
  renderTable();
  renderDatasheets();
  initLightbox();

  if (hotspots.length > 0) {
    selectHotspot(hotspots[0].id);
  }
})();
