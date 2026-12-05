const STORAGE_KEY = 'reportes_site_mp_v17_2';

const SECCIONES_CONFIG = {
  1: {
    titulo: '1. F17-CARPETA DE FOTOS',
    desc: 'Subir fotografías de inspección y carpeta F17 del sitio.',
    items: Array.from({ length: 20 }, (_, i) => `1.${i + 1} Fotografía F17 - Punto ${i + 1}`)
  },
  2: {
    titulo: '2. FORMATOS MP',
    desc: 'Subir fotografías y documentos PDF de formatos de mantenimiento preventivo.',
    items: Array.from({ length: 20 }, (_, i) => `2.${i + 1} Formato MP - Hoja ${i + 1}`)
  },
  3: {
    titulo: '3. MANTENIMIENTO PREVENTIVO',
    desc: 'Evidencia fotográfica de trabajos ejecutados antes, durante y después.',
    items: Array.from({ length: 20 }, (_, i) => `3.${i + 1} Actividad MP - Evidencia ${i + 1}`)
  }
};

let sites = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
if (sites.length === 0) {
  sites = [
    { id: 's2', nombre: 'Prueba 2', gps: true, ubicacion: '', files: {}, na: {} },
    { id: 's1', nombre: 'Prueba 1', gps: true, ubicacion: 'Piura', files: {}, na: {} }
  ];
  guardarDatos();
}

let activeSiteId = null;
let activeSection = 1;
let activeFilter = 'all';
let pendingUploadKey = null;

function guardarDatos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sites));
}

function calcularStats(site) {
  let completadas = 0;
  let totalArchivos = 0;
  let totalBytes = 0;

  for (let sec = 1; sec <= 3; sec++) {
    for (let idx = 0; idx < 20; idx++) {
      const key = `${sec}_${idx}`;
      const arr = site.files[key] || [];
      if (arr.length > 0 || site.na[key]) {
        completadas++;
      }
      totalArchivos += arr.length;
      arr.forEach(f => totalBytes += (f.size || 0));
    }
  }
  const pct = Math.round((completadas / 60) * 100);
  const mb = (totalBytes / (1024 * 1024)).toFixed(1);
  return { completadas, pct, totalArchivos, mb };
}

function renderLista() {
  const container = document.getElementById('folders-container');
  container.innerHTML = '';

  sites.forEach(site => {
    const st = calcularStats(site);
    const metaExtra = site.ubicacion ? site.ubicacion : (site.gps ? 'GPS activo' : 'Sin GPS');
    const div = document.createElement('div');
    div.className = 'folder-item';
    div.innerHTML = `
      <div class="folder-top">
        <h3>${escapeHtml(site.nombre)}</h3>
        <span class="folder-meta">${st.pct}% (${st.completadas}/60) · ${st.mb} MB · ${escapeHtml(metaExtra)}</span>
      </div>
      <div class="folder-actions-grid">
        <button class="btn btn-open" onclick="abrirCarpeta('${site.id}')">Abrir</button>
        <button class="btn" onclick="editarCarpeta('${site.id}')">Editar</button>
        <button class="btn" onclick="compartirSite('${site.id}')">Compartir</button>
        <button class="btn btn-danger" onclick="eliminarCarpeta('${site.id}')">Eliminar</button>
      </div>
    `;
    container.appendChild(div);
  });
}

function crearCarpeta() {
  const inputNombre = document.getElementById('site-name');
  const inputUbic = document.getElementById('manual-location');
  const checkGps = document.getElementById('gps-stamp');

  const nombre = inputNombre.value.trim();
  if (!nombre) return alert('Ingresa un nombre de carpeta.');

  const nuevo = {
    id: 'site_' + Date.now(),
    nombre,
    gps: checkGps.checked,
    ubicacion: inputUbic.value.trim(),
    files: {},
    na: {}
  };

  sites.unshift(nuevo);
  guardarDatos();
  renderLista();
  inputNombre.value = '';
  inputUbic.value = '';
}

function editarCarpeta(id) {
  const site = sites.find(s => s.id === id);
  if (!site) return;
  const nuevoNombre = prompt('Nuevo nombre para la carpeta:', site.nombre);
  if (nuevoNombre && nuevoNombre.trim()) {
    site.nombre = nuevoNombre.trim();
    guardarDatos();
    renderLista();
    if (activeSiteId === id) actualizarCabeceraDetalle();
  }
}

function editarDesdeDetalle() {
  if (activeSiteId) editarCarpeta(activeSiteId);
}

function eliminarCarpeta(id) {
  const site = sites.find(s => s.id === id);
  if (!site) return;
  if (confirm(`¿Eliminar la carpeta "${site.nombre}" y todos sus archivos?`)) {
    sites = sites.filter(s => s.id !== id);
    guardarDatos();
    renderLista();
  }
}

function abrirCarpeta(id) {
  activeSiteId = id;
  activeSection = 1;
  activeFilter = 'all';
  document.getElementById('search-input').value = '';
  document.querySelectorAll('.sec-tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  document.querySelectorAll('.pill').forEach((p, i) => p.classList.toggle('active', i === 0));

  actualizarCabeceraDetalle();
  renderSeccion();

  document.getElementById('view-list').classList.add('hidden');
  document.getElementById('view-detail').classList.remove('hidden');
}

function volverLista() {
  activeSiteId = null;
  renderLista();
  document.getElementById('view-detail').classList.add('hidden');
  document.getElementById('view-list').classList.remove('hidden');
}

function actualizarCabeceraDetalle() {
  const site = sites.find(s => s.id === activeSiteId);
  if (!site) return;
  const st = calcularStats(site);
  document.getElementById('detail-title').textContent = site.nombre;
  document.getElementById('detail-stats').textContent = `${st.pct}% (${st.completadas}/60) · ${st.totalArchivos} arch · ${st.mb} MB`;
  document.getElementById('detail-progress').style.width = `${st.pct}%`;
  document.getElementById('detail-gps').textContent = site.ubicacion
    ? `Ubicación manual: ${site.ubicacion} · Sello GPS: ${site.gps ? 'Activo' : 'Inactivo'}`
    : `Ubicación: GPS automático · Sello GPS: ${site.gps ? 'Activo' : 'Inactivo'}`;
}

function cambiarSeccion(sec, btn) {
  activeSection = sec;
  document.querySelectorAll('.sec-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSeccion();
}

function setFiltro(filtro, btn) {
  activeFilter = filtro;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderSeccion();
}

function filtrarItems() {
  renderSeccion();
}

function limpiarBusqueda() {
  document.getElementById('search-input').value = '';
  renderSeccion();
}

function renderSeccion() {
  const site = sites.find(s => s.id === activeSiteId);
  if (!site) return;

  const cfg = SECCIONES_CONFIG[activeSection];
  document.getElementById('sec-heading').textContent = cfg.titulo;
  document.getElementById('sec-desc').textContent = cfg.desc;

  const query = document.getElementById('search-input').value.trim().toLowerCase();
  const listEl = document.getElementById('items-list');
  listEl.innerHTML = '';

  let secDone = 0;
  cfg.items.forEach((label, idx) => {
    const key = `${activeSection}_${idx}`;
    const files = site.files[key] || [];
    const isNa = !!site.na[key];
    const isDone = files.length > 0 || isNa;
    if (isDone) secDone++;

    if (query && !label.toLowerCase().includes(query)) return;
    if (activeFilter === 'pending' && isDone) return;
    if (activeFilter === 'done' && !isDone) return;

    const row = document.createElement('div');
    row.className = 'item-row' + (isDone ? ' done' : '');
    row.innerHTML = `
      <div class="item-info">
        <div class="item-title">${escapeHtml(label)}</div>
        <div class="item-sub">${isNa ? 'Marcado como N.A.' : (files.length > 0 ? `${files.length} archivo(s) cargado(s)` : 'Pendiente')}</div>
      </div>
      <div class="item-btns">
        <button class="btn btn-open" onclick="solicitarArchivo('${key}')">+ Subir</button>
        <button class="btn" onclick="toggleNA('${key}')">${isNa ? 'Quitar N.A.' : 'N.A.'}</button>
      </div>
    `;
    listEl.appendChild(row);
  });

  document.getElementById('sec-badge').textContent = `${secDone}/20`;
}

function solicitarArchivo(key) {
  pendingUploadKey = key;
  document.getElementById('file-picker').click();
}

async function procesarArchivos(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length || !activeSiteId || !pendingUploadKey) return;

  const site = sites.find(s => s.id === activeSiteId);
  if (!site.files[pendingUploadKey]) site.files[pendingUploadKey] = [];

  for (const file of files) {
    const dataUrl = await leerComoDataURL(file);
    site.files[pendingUploadKey].push({
      name: file.name,
      size: file.size,
      type: file.type,
      dataUrl
    });
  }

  delete site.na[pendingUploadKey];
  guardarDatos();
  actualizarCabeceraDetalle();
  renderSeccion();
  event.target.value = '';
}

function toggleNA(key) {
  const site = sites.find(s => s.id === activeSiteId);
  if (!site) return;
  site.na[key] = !site.na[key];
  guardarDatos();
  actualizarCabeceraDetalle();
  renderSeccion();
}

function leerComoDataURL(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

async function generarBlobZip(site) {
  const zip = new JSZip();
  const root = zip.folder(site.nombre);

  for (let sec = 1; sec <= 3; sec++) {
    const secFolder = root.folder(SECCIONES_CONFIG[sec].titulo);
    for (let idx = 0; idx < 20; idx++) {
      const key = `${sec}_${idx}`;
      const arr = site.files[key] || [];
      if (arr.length > 0) {
        const itemFolder = secFolder.folder(SECCIONES_CONFIG[sec].items[idx]);
        arr.forEach((f, fIdx) => {
          const base64 = f.dataUrl.split(',')[1];
          itemFolder.file(`${fIdx + 1}_${f.name}`, base64, { base64: true });
        });
      }
    }
  }
  return await zip.generateAsync({ type: 'blob' });
}

async function descargarZip() {
  const site = sites.find(s => s.id === activeSiteId);
  if (!site) return;
  const blob = await generarBlobZip(site);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${site.nombre}.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

async function compartirSite(id) {
  const site = sites.find(s => s.id === id);
  if (!site) return;
  const blob = await generarBlobZip(site);
  const file = new File([blob], `${site.nombre}.zip`, { type: 'application/zip' });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({
      title: site.nombre,
      text: `Reporte fotográfico: ${site.nombre}`,
      files: [file]
    }).catch(() => {});
  } else {
    alert(`Tu navegador no permite compartir archivos directamente. Se descargará ${site.nombre}.zip.`);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${site.nombre}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  }
}

function compartirDesdeDetalle() {
  if (activeSiteId) compartirSite(activeSiteId);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

renderLista();
