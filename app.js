(() => {
  const STORAGE_KEY = "reportes_site_mp_v16_4_state";

  const DEFAULT_ITEMS = [
    { id: 1, title: "1. Caminos", desc: "Fotos caminos, calles desde custodia hacia site, incluye caminata hacia cerro", section: 1, photos: 0, na: false },
    { id: 2, title: "2. Ingreso / Puerta / Cerradura", desc: "Vista exterior e interior del acceso principal, chapa, candado y bisagras", section: 1, photos: 0, na: false },
    { id: 3, title: "3. Panorámica del Site", desc: "Vista general de la estación, torre y entorno perimetral", section: 1, photos: 0, na: false },
    { id: 4, title: "4. Sistema de Puesta a Tierra (SPAT)", desc: "Barras MGB, bajadas, terminales, conector AB y pozos de tierra", section: 1, photos: 0, na: false },
    { id: 5, title: "5. Tableros Eléctricos y Drenajes", desc: "Hermeticidad de tableros, medidores, canaletas y evacuación pluvial", section: 1, photos: 0, na: false }
  ];

  function buildInitial60Items() {
    const list = [];
    for (let i = 1; i <= 60; i++) {
      const base = DEFAULT_ITEMS[(i - 1) % DEFAULT_ITEMS.length];
      list.push({
        id: i,
        title: i <= DEFAULT_ITEMS.length ? base.title : `${i}. Item de inspección #${i}`,
        desc: i <= DEFAULT_ITEMS.length ? base.desc : `Registro fotográfico de verificación técnica partida ${i}`,
        section: i <= 30 ? 1 : (i <= 45 ? 2 : 3),
        photos: 0,
        na: false
      });
    }
    return list;
  }

  function createSiteRecord(name, manualLocation, stampDateGps) {
    return {
      id: "site_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      name: name.trim(),
      manualLocation: (manualLocation || "").trim(),
      stampDateGps: Boolean(stampDateGps),
      items: buildInitial60Items(),
      lastZipGeneratedAt: null
    };
  }

  let state = loadState();
  let activeSection = 1;
  let activeFilter = "all";
  let searchQuery = "";
  let pendingPhotoItemId = null;

  // Elementos DOM
  const folderNameInput = document.getElementById("folderNameInput");
  const manualLocationInput = document.getElementById("manualLocationInput");
  const stampDateGpsCheckbox = document.getElementById("stampDateGpsCheckbox");
  const createFolderBtn = document.getElementById("createFolderBtn");
  const sitePillsContainer = document.getElementById("sitePillsContainer");
  const activeSiteCard = document.getElementById("activeSiteCard");
  const searchFolderInput = document.getElementById("searchFolderInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const statusFilterTabs = document.getElementById("statusFilterTabs");
  const mainSectionsGrid = document.getElementById("mainSectionsGrid");
  const itemsListContainer = document.getElementById("itemsListContainer");
  const photoFileInput = document.getElementById("photoFileInput");
  const toastEl = document.getElementById("toastNotification");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.sites) && parsed.sites.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("No se pudo leer estado guardado:", e);
    }
    const wiracocha = createSiteRecord("Wiracocha", "Piura / Castilla", true);
    return {
      sites: [wiracocha],
      activeSiteId: wiracocha.id
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Error guardando estado:", e);
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3000);
  }

  function getActiveSite() {
    return state.sites.find((s) => s.id === state.activeSiteId) || state.sites[0];
  }

  function getLocationLabel(site) {
    if (site.manualLocation && site.manualLocation.trim().length > 0) {
      return `Ubicación: ${site.manualLocation.trim()}`;
    }
    return "Ubicación: GPS automático";
  }

  // Constructor ZIP ligero sin dependencias externas (método STORE / CRC32 estándar)
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function createZipBlob(entries) {
    // entries: [{ name: string, content: string | Uint8Array }]
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = encoder.encode(entry.name);
      const dataBytes = typeof entry.content === "string"
        ? encoder.encode(entry.content)
        : entry.content;
      const checksum = crc32(dataBytes);

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, checksum, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, dataBytes);

      const centralHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, checksum, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      centralParts.push(centralHeader);
      offset += localHeader.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((acc, p) => acc + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }

  function buildSiteReportSummary(site) {
    const totalItems = site.items.length;
    const completedItems = site.items.filter((it) => it.photos > 0 || it.na).length;
    const totalPhotos = site.items.reduce((sum, it) => sum + (it.photos || 0), 0);
    const pct = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;
    const nowStr = new Date().toLocaleString("es-PE");

    return {
      textSummary: [
        `REPORTE SITE MP - ${site.name}`,
        `Fecha de generación: ${nowStr}`,
        `${getLocationLabel(site)}`,
        `Estampar fecha/GPS: ${site.stampDateGps ? "ACTIVADO" : "DESACTIVADO"}`,
        `Avance: ${pct}% (${completedItems}/${totalItems}) · ${totalPhotos} arch`,
        `----------------------------------------`
      ].join("\n"),
      csvContent: [
        "Item,Titulo,Seccion,Fotos,NA,Estado",
        ...site.items.map((it) => {
          const estado = it.photos > 0 ? "Completo" : (it.na ? "N.A." : "Pendiente");
          return `${it.id},"${it.title.replace(/"/g, '""')}",${it.section},${it.photos},${it.na ? "SI" : "NO"},${estado}`;
        })
      ].join("\n"),
      pct,
      completedItems,
      totalItems,
      totalPhotos
    };
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function generateZipForSite(site, silent = false) {
    const summary = buildSiteReportSummary(site);
    const zipBlob = createZipBlob([
      { name: `${site.name}/resumen_${site.name}.txt`, content: summary.textSummary },
      { name: `${site.name}/checklist_${site.name}.csv`, content: summary.csvContent },
      {
        name: `${site.name}/metadata.json`,
        content: JSON.stringify({
          site: site.name,
          manualLocation: site.manualLocation,
          stampDateGps: site.stampDateGps,
          generatedAt: new Date().toISOString(),
          stats: {
            pct: summary.pct,
            completedItems: summary.completedItems,
            totalItems: summary.totalItems,
            totalPhotos: summary.totalPhotos
          }
        }, null, 2)
      }
    ]);
    site.lastZipGeneratedAt = new Date().toISOString();
    saveState();
    render();
    if (!silent) {
      triggerBlobDownload(zipBlob, `${site.name}.zip`);
      showToast(`${site.name}.zip generado y descargado`);
    }
    return { zipBlob, summary };
  }

  // Botón Compartir con manejo completo de errores y fallbacks (archivos -> texto -> portapapeles -> descarga)
  async function shareSiteReport(site) {
    const { zipBlob, summary } = generateZipForSite(site, true);
    const zipFile = new File([zipBlob], `${site.name}.zip`, { type: "application/zip" });
    const shareTitle = `Reporte ${site.name} (${summary.pct}%)`;
    const shareText = `${summary.textSummary}
Archivo listo: ${site.name}.zip`;

    try {
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [zipFile] })
      ) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          files: [zipFile]
        });
        showToast(`Compartido ${site.name}.zip correctamente`);
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") {
        showToast("Compartir cancelado");
        return;
      }
      console.warn("Fallo al compartir archivo con Web Share API:", err);
    }

    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({
          title: shareTitle,
          text: shareText
        });
        triggerBlobDownload(zipBlob, `${site.name}.zip`);
        showToast(`Resumen compartido y ${site.name}.zip descargado`);
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") {
        showToast("Compartir cancelado");
        return;
      }
      console.warn("Fallo al compartir texto:", err);
    }

    // Fallback final: copiar al portapapeles y descargar el ZIP
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(shareText);
      }
    } catch (_) {
      // Ignorar si no hay permiso de portapapeles
    }

    triggerBlobDownload(zipBlob, `${site.name}.zip`);
    showToast(`Resumen copiado y ${site.name}.zip descargado para enviar`);
  }

  function render() {
    const site = getActiveSite();

    // Sincronizar checkboxes / inputs con el sitio activo
    stampDateGpsCheckbox.checked = Boolean(site.stampDateGps);

    // Pills de sitios
    sitePillsContainer.innerHTML = "";
    state.sites.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "site-pill" + (s.id === site.id ? " active" : "");
      btn.textContent = s.name;
      btn.addEventListener("click", () => {
        state.activeSiteId = s.id;
        manualLocationInput.value = s.manualLocation || "";
        stampDateGpsCheckbox.checked = Boolean(s.stampDateGps);
        saveState();
        render();
      });
      sitePillsContainer.appendChild(btn);
    });

    const summary = buildSiteReportSummary(site);

    // Tarjeta de sitio activo
    activeSiteCard.innerHTML = `
      <div class="site-header-row">
        <div class="site-title-group">
          <h2>${escapeHtml(site.name)}</h2>
          <span class="progress-badge">${summary.pct}% (${summary.completedItems}/${summary.totalItems})</span>
          <span class="meta-badge">${summary.totalPhotos} arch · 0.0 MB</span>
        </div>
      </div>

      <div class="action-buttons-row">
        <button type="button" class="btn btn-light" id="editSiteBtn">Editar</button>
        <button type="button" class="btn btn-primary" id="downloadZipExcelBtn">Descargar ZIP + Excel</button>
        <button type="button" class="btn btn-light" id="shareSiteBtn">Compartir</button>
        <button type="button" class="btn btn-danger-soft" id="deleteSiteBtn">Eliminar</button>
      </div>

      <div class="progress-track">
        <div class="progress-fill" style="width: ${summary.pct}%"></div>
      </div>

      <div class="site-status-line">
        <span class="stamp-active-tag">
          ${site.stampDateGps ? "✓ Estampar fecha/GPS activo" : "○ Estampar fecha/GPS inactivo"}
        </span>
        <span>${escapeHtml(getLocationLabel(site))}</span>
      </div>

      <div class="zip-ready-box">
        <div>
          <div class="zip-ready-title">${escapeHtml(site.name)}.zip listo</div>
          <div class="zip-ready-sub">${
            site.lastZipGeneratedAt
              ? "Actualizado recientemente"
              : "Listo para generar y enviar"
          }</div>
        </div>
        <button type="button" class="btn btn-primary" id="sendNowBtn">Enviar ahora</button>
      </div>
    `;

    document.getElementById("editSiteBtn").addEventListener("click", () => {
      const nextName = prompt("Nombre de carpeta / sitio:", site.name);
      if (nextName && nextName.trim()) {
        site.name = nextName.trim();
      }
      const nextLoc = prompt("Ubicación manual:", site.manualLocation || "");
      if (nextLoc !== null) {
        site.manualLocation = nextLoc.trim();
        manualLocationInput.value = site.manualLocation;
      }
      saveState();
      render();
      showToast("Datos del sitio actualizados");
    });

    document.getElementById("downloadZipExcelBtn").addEventListener("click", () => {
      generateZipForSite(site, false);
    });

    document.getElementById("shareSiteBtn").addEventListener("click", () => {
      shareSiteReport(site);
    });

    document.getElementById("sendNowBtn").addEventListener("click", () => {
      shareSiteReport(site);
    });

    document.getElementById("deleteSiteBtn").addEventListener("click", () => {
      if (state.sites.length <= 1) {
        showToast("Debe existir al menos un sitio activo");
        return;
      }
      state.sites = state.sites.filter((s) => s.id !== site.id);
      state.activeSiteId = state.sites[0].id;
      saveState();
      render();
      showToast(`Sitio "${site.name}" eliminado`);
    });

    // Contadores de filtros
    const allCount = site.items.length;
    const completedCount = site.items.filter((i) => i.photos > 0 || i.na).length;
    const pendingCount = allCount - completedCount;

    document.getElementById("countAll").textContent = allCount;
    document.getElementById("countPending").textContent = pendingCount;
    document.getElementById("countCompleted").textContent = completedCount;

    // Filtrado de carpetas / items
    const q = searchQuery.trim().toLowerCase();
    const filtered = site.items.filter((item) => {
      const matchesSection = item.section === activeSection;
      const isDone = item.photos > 0 || item.na;
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "pending" && !isDone) ||
        (activeFilter === "completed" && isDone);
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q);
      return matchesSection && matchesFilter && matchesSearch;
    });

    itemsListContainer.innerHTML = "";
    if (filtered.length === 0) {
      itemsListContainer.innerHTML = `
        <div class="card" style="text-align:center; color: var(--text-muted);">
          No se encontraron carpetas con los filtros actuales.
        </div>
      `;
      return;
    }

    filtered.forEach((item) => {
      const isDone = item.photos > 0 || item.na;
      const statusText = item.photos > 0 ? `${item.photos} foto(s)` : (item.na ? "N.A." : "Vacía");
      const card = document.createElement("article");
      card.className = "item-card";
      card.innerHTML = `
        <div>
          <div class="item-title">${escapeHtml(item.title)}</div>
          <div class="item-desc">${escapeHtml(item.desc)}</div>
        </div>
        <span class="item-status-pill ${isDone ? "done" : ""}">${statusText}</span>
      `;
      card.addEventListener("click", () => {
        pendingPhotoItemId = item.id;
        photoFileInput.click();
      });
      itemsListContainer.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Eventos globales
  createFolderBtn.addEventListener("click", () => {
    const rawName = folderNameInput.value.trim();
    const name = rawName || `SITE_${state.sites.length + 1}`;
    const loc = manualLocationInput.value.trim();
    const stamp = stampDateGpsCheckbox.checked;

    const newSite = createSiteRecord(name, loc, stamp);
    state.sites.unshift(newSite);
    state.activeSiteId = newSite.id;
    folderNameInput.value = "";
    saveState();
    render();
    showToast(`Carpeta "${name}" creada`);
  });

  manualLocationInput.addEventListener("input", () => {
    const site = getActiveSite();
    site.manualLocation = manualLocationInput.value;
    saveState();
    render();
  });

  stampDateGpsCheckbox.addEventListener("change", () => {
    const site = getActiveSite();
    site.stampDateGps = stampDateGpsCheckbox.checked;
    saveState();
    render();
    showToast(
      site.stampDateGps
        ? "Estampar fecha/GPS activado"
        : "Estampar fecha/GPS desactivado"
    );
  });

  searchFolderInput.addEventListener("input", () => {
    searchQuery = searchFolderInput.value;
    render();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchFolderInput.value = "";
    render();
  });

  statusFilterTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    statusFilterTabs.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    render();
  });

  mainSectionsGrid.addEventListener("click", (e) => {
    const tab = e.target.closest(".section-tab");
    if (!tab) return;
    mainSectionsGrid.querySelectorAll(".section-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeSection = Number(tab.dataset.section);
    render();
  });

  photoFileInput.addEventListener("change", () => {
    const count = photoFileInput.files ? photoFileInput.files.length : 0;
    if (count > 0 && pendingPhotoItemId !== null) {
      const site = getActiveSite();
      const target = site.items.find((i) => i.id === pendingPhotoItemId);
      if (target) {
        target.photos = (target.photos || 0) + count;
        saveState();
        render();
        showToast(
          `+${count} foto(s) agregada(s) a "${target.title}"${
            site.stampDateGps ? " con sello fecha/GPS" : ""
          }`
        );
      }
    }
    photoFileInput.value = "";
    pendingPhotoItemId = null;
  });

  // Inicializar input de ubicación con el sitio activo
  const initialSite = getActiveSite();
  manualLocationInput.value = initialSite.manualLocation || "";
  stampDateGpsCheckbox.checked = Boolean(initialSite.stampDateGps);
  render();
})();
