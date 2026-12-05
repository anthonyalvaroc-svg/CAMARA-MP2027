const F17_FOLDERS = [
  { id: "f17_01", code: "F17-01", tab: "f17", name: "1. Caminos", desc: "Fotos caminos, calles desde custodia hacia site, incluye caminata hacia cerro" },
  { id: "f17_02", code: "F17-02", tab: "f17", name: "2. Edificio & Cercos", desc: "Fotos panorámicas del edificio o site por los 4 lados" },
  { id: "f17_03", code: "F17-03", tab: "f17", name: "3. Medidor & Tableros & Contadores", desc: "Fotos panorámicas de los tableros, suministros y contadores" },
  { id: "f17_04", code: "F17-04", tab: "f17", name: "4. Accesos & Puertas", desc: "Fotos de acceso a edificio, puertas, escaleras incluye llaves o candados" },
  { id: "f17_05", code: "F17-05", tab: "f17", name: "5. Base de torre & Linea de Vida", desc: "Fotos de pedestal de torre y base de vientos o arriostres por los 4 lados" },
  { id: "f17_06", code: "F17-06", tab: "f17", name: "6. Equipos en piso & Losas", desc: "Fotos panorámicas de gabinetes incluye plataforma, módulos, GPS en piso" },
  { id: "f17_07", code: "F17-07", tab: "f17", name: "7. Sistema de puesta a tierra", desc: "Fotos de barras en piso y torre, cable de bajada de aterramiento, pararrayo, pozos tierra limpieza y mediciones" },
  { id: "f17_08", code: "F17-08", tab: "f17", name: "8. Portacables & Escalerillas rack", desc: "Fotos de escalerilla en piso y torre" },
  { id: "f17_09", code: "F17-09", tab: "f17", name: "9. Sistema de balizamiento", desc: "Fotos de fanales, fotocelda, cable vulcanizado, limpieza de fanales y prueba de funcionamiento" },
  { id: "f17_10", code: "F17-10", tab: "f17", name: "10. Equipos en torre", desc: "Fotos panorámico de equipos, etiqueta, cables, inicio y fin de soportes, medición de tubo, altura de equipo" },
  { id: "f17_11", code: "F17-11", tab: "f17", name: "11. Vista encima de torre", desc: "Fotos de torres hacia abajo por los 4 lados" },
  { id: "f17_12", code: "F17-12", tab: "f17", name: "12. Vista panoramica de torre", desc: "Fotos panorámico de torre incluye zoom de área de roldana por los 4 lados" },
  { id: "f17_13", code: "F17-13", tab: "f17", name: "13. Vista de site general", desc: "Fotos generales, pisos, paredes, equipos, letrero, luminarias, tomacorrientes, techos, soportes" },
  { id: "f17_14", code: "F17-14", tab: "f17", name: "14. Transformadores & Postes", desc: "Fotos de postes de cometida, fotos de poste de transformador incluye zoom a transformador" },
  { id: "f17_15", code: "F17-15", tab: "f17", name: "15. Vistas de 30° encima de torre cada foto 5MB", desc: "Fotos en horizontal 12 fotos cada 30 grados, fotos barrido 0 a 180 y 180 a 360 (3 rondas) - Alta resolución" },
  { id: "f17_16", code: "F17-16", tab: "f17", name: "16. Generadores", desc: "Fotos de generadores, tanque combustible, fotos de área de generador" },
  { id: "f17_17", code: "F17-17", tab: "f17", name: "17. Estado de torre", desc: "Fotos de ángulos, pernería y prueba de torque, estado de pintura, verificar corrosión y faltantes" },
  { id: "f17_18", code: "F17-18", tab: "f17", name: "18. Vista panoramica de la estación por dentro y fuera", desc: "Fotos panorámicas de paredes por dentro y fuera por 4 lados" },
  { id: "f17_19", code: "F17-19", tab: "f17", name: "19. Vista de ingreso de Fibra Optica, identificar Operador, abrir cajas de pase", desc: "Fotos etiquetar operador fibra óptica, fotos de recorrido, cámaras" },
  { id: "f17_20", code: "F17-20", tab: "f17", name: "20. Diagrama Unifilar desde Medidor hasta tableros", desc: "Dibujar diagrama de recorrido de suministro ATP hacia tablero ATP" },
  { id: "f17_21", code: "F17-21", tab: "f17", name: "21. Diagrama Unifilar de Tableros", desc: "Dibujar diagrama de recorrido de suministro operador hacia tablero operador" },
  { id: "f17_22", code: "F17-22", tab: "f17", name: "22. Diagrama de traslado desde Provincia al site", desc: "Escribir el recorrido de la ruta desde el custodio hacia el site, zonas puntuales y tiempo" },
  { id: "f17_23", code: "F17-23", tab: "f17", name: "23. Vista de concertina", desc: "Fotos verificar corrosión y cortado de concertina, incluye reparar concertina, foto antes y después" },
  { id: "f17_24", code: "F17-24", tab: "f17", name: "24. Vista de buzones abiertos y cerrados", desc: "Fotos de buzones abierto y cerrado, fibra óptica, llave y candado, limpieza de buzones" },
  { id: "f17_25", code: "F17-25", tab: "f17", name: "25. Etiquetado de llaves y video de validacion", desc: "Fotos de llaves sueltas del manojo y etiquetado en piso, video funcionamiento de la llave en la puerta principal" },
  { id: "f17_26", code: "F17-26", tab: "f17", name: "26. Estado de polimero, pvc, persiana, radomo, etc", desc: "Fotos panorámica de polímero o PVC, pernería, empalmes, pintura" },
  { id: "f17_27", code: "F17-27", tab: "f17", name: "27. Vista de luminarias en poste, site, arqueta", desc: "Fotos de luminarias apagadas y prendidas en sala equipos y poste si aplica" },
  { id: "f17_28", code: "F17-28", tab: "f17", name: "28. Fotos de gestion ambiental", desc: "Fotos de charla y personal con EPPs, señalización y gestión de residuos, uso de EPPs de técnico" },
  { id: "f17_29", code: "F17-29", tab: "f17", name: "29. Fotos de cambio de batería", desc: "Fotos y videos de proceso de cambio de batería, medición de batería, video funcionamiento de candado nuevo" }
];

const FORMATOS_FOLDERS = [
  { id: "fmt_01", code: "FMT-01", tab: "formatos", name: "2. FORMATOS MP", desc: "Subir fotografías y documentos PDF de formatos de mantenimiento preventivo" }
];

const MP_FOLDERS = [
  { id: "mp_01", code: "MP-01", tab: "mp", name: "1. Personal con EPPs & Equipos utilizados", desc: "Foto de personal con EPPs y charla de 5 minutos, equipos utilizados, telurómetro, pinza, desarmadores, brújula" },
  { id: "mp_02", code: "MP-02", tab: "mp", name: "2. Altura de torre", desc: "Foto de arriba hacia abajo, de abajo hacia arriba, incluye altura torre base, roldana superior e inferior" },
  { id: "mp_03", code: "MP-03", tab: "mp", name: "3. Medida de pedestal", desc: "Foto panorámica de altura, largo y ancho" },
  { id: "mp_04", code: "MP-04", tab: "mp", name: "4. Limpieza de fanales", desc: "Fotos limpieza de fanales y fotocelda" },
  { id: "mp_05", code: "MP-05", tab: "mp", name: "5. Limpieza de pozos", desc: "Fotos limpieza de pozos tierra, incluye pintado" },
  { id: "mp_06", code: "MP-06", tab: "mp", name: "6. Limpieza del site y Polimero", desc: "Fotos de limpieza de pisos, paredes, escalerilla, bastidores, polímero o PVC en torre" },
  { id: "mp_07", code: "MP-07", tab: "mp", name: "7. Trabajo en contador", desc: "Fotos panorámica, limpieza y medición de contadores" },
  { id: "mp_08", code: "MP-08", tab: "mp", name: "8. Aceitado en chapas y bisagras", desc: "Fotos de limpieza y aceitado de chapas, bisagras de todas las puertas en site" },
  { id: "mp_09", code: "MP-09", tab: "mp", name: "9. Validación de diagrama unifilar de tableros", desc: "Fotos dibujar en hoja el diagrama actual desde suministro hacia tableros incluye todas las llaves" },
  { id: "mp_10", code: "MP-10", tab: "mp", name: "10. Prueba de espesor", desc: "Fotos de espesor de pintura y galvanizado en valor mils en varias partes de la torre" },
  { id: "mp_11", code: "MP-11", tab: "mp", name: "11. Prueba de adherencia", desc: "Fotos de corte, cinta cerrada, cinta abierta en varias partes de la torre" },
  { id: "mp_12", code: "MP-12", tab: "mp", name: "12. Limpieza y engrase de BT", desc: "Fotos antes, con espátula y después engrasado de todas las barras en piso y torre" },
  { id: "mp_13", code: "MP-13", tab: "mp", name: "13. Mantenimiento de tableros", desc: "Fotos de limpieza con brocha y torque de todos los tableros en la estación" },
  { id: "mp_14", code: "MP-14", tab: "mp", name: "14. Medición de tableros", desc: "Fotos de mediciones de amperios (R,S,T) y voltaje (RS, RT, ST) en I.G y salida de equipos o tablero operador" },
  { id: "mp_15", code: "MP-15", tab: "mp", name: "15. Limpieza de pedestal", desc: "Fotos de limpieza con escoba en pedestal y base de vientos u arriostres" },
  { id: "mp_16", code: "MP-16", tab: "mp", name: "16. Mantenimiento y medidas de equipos en piso", desc: "Fotos de mantenimiento de limpieza con escoba y medición con wincha de todos los equipos en piso (ancho, largo y altura)" },
  { id: "mp_17", code: "MP-17", tab: "mp", name: "17. Brujula", desc: "Fotos de brújula y escrito con plumón el azimut en la pata de torre" },
  { id: "mp_18", code: "MP-18", tab: "mp", name: "18. GPS", desc: "Fotos panorámica y de cerca a GPS en base de torre, que se note las coordenadas (grados, minutos y segundos)" },
  { id: "mp_19", code: "MP-19", tab: "mp", name: "19. Altura de edificio", desc: "Altura edificio, altura parapeto, altura escalera azotea" },
  { id: "mp_20", code: "MP-20", tab: "mp", name: "20. Uso de nivel", desc: "Foto panorámica de nivel en montante de torre, en torre ventada, mástil y autosoportada, monopolo" },
  { id: "mp_21", code: "MP-21", tab: "mp", name: "21. Aplicación de spray", desc: "Foto aplicación en accesorios de línea de vida, accesorios de vientos, grampas y grilletes si están oxidados" },
  { id: "mp_22", code: "MP-22", tab: "mp", name: "22. Soportes vacios en torre, mastil, altura y azimut", desc: "Fotos panorámica de tubo, foto de medida de tubo, azimut, altura eje de tubo de todos los soportes vacíos" },
  { id: "mp_23", code: "MP-23", tab: "mp", name: "23. Vistas de las cordenadas de cada arista del site", desc: "Fotos panorámica de GPS en cada esquina de sala equipos, escribir con plumón A, B, C, D" },
  { id: "mp_24", code: "MP-24", tab: "mp", name: "24. Vistas de las medidas del perimetro del site", desc: "Fotos panorámica y cerca de medida de wincha de ancho, largo y altura de sala de equipo" },
  { id: "mp_25", code: "MP-25", tab: "mp", name: "25. Mantenimiento de ramas y hojas del monopolo", desc: "Fotos de limpieza de ojos y cambio de cintillo de hojas en mimetizado si aplica" },
  { id: "mp_26", code: "MP-26", tab: "mp", name: "26. Mantenimiento de aires forzados y video de funcionamiento", desc: "Fotos de panorámica, limpieza, placas, medición de inyector y extractor, fotos exterior de extractor y limpieza rejilla" },
  { id: "mp_27", code: "MP-27", tab: "mp", name: "27. Altura soporte ocupados", desc: "Fotos panorámica de altura de eje de soportes ocupados, escribir qué operador y equipo está en ese soporte" },
  { id: "mp_28", code: "MP-28", tab: "mp", name: "28. Vista de Azotea", desc: "Fotos panorámica de azotea de propietario por los 4 lados" },
  { id: "mp_29", code: "MP-29", tab: "mp", name: "29. Vista de Limpieza exterior 4 lados", desc: "Fotos de limpieza exterior, limpiar basura y maleza 1 metro y medio aprox., fotos de antes y después" },
  { id: "mp_30", code: "MP-30", tab: "mp", name: "30. Fotos del mtto de video camara", desc: "Fotos de limpieza de cámara, torque tablero, reiniciar cámara si requiere, verificar funcionamiento con Cristian Salazar" }
];

const ALL_SUBFOLDERS = [...F17_FOLDERS, ...FORMATOS_FOLDERS, ...MP_FOLDERS];
const ALL_SUBFOLDERS_COUNT = ALL_SUBFOLDERS.length; // 60

// Gestión de memoria de ObjectURLs
const activeThumbUrls = new Set();
let activeViewerUrl = null;
let activeCamPreviewUrl = null;

function revokeThumbUrls() {
  activeThumbUrls.forEach((u) => URL.revokeObjectURL(u));
  activeThumbUrls.clear();
}

function revokeViewerUrl() {
  if (activeViewerUrl) {
    URL.revokeObjectURL(activeViewerUrl);
    activeViewerUrl = null;
  }
}

// IndexedDB
let db;
const DB_NAME = "ReportesSiteDB_v15";
const DB_VERSION = 1;

function initDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const database = e.target.result;
      if (!database.objectStoreNames.contains("projects")) {
        database.createObjectStore("projects", { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains("files")) {
        const store = database.createObjectStore("files", { keyPath: "id" });
        store.createIndex("projectId", "projectId", { unique: false });
      }
    };
    req.onsuccess = (e) => {
      db = e.target.result;
      resolve(db);
    };
    req.onerror = (e) => reject(e.target.error || e);
  });
}

function dbGetAllProjects() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("projects", "readonly");
    const req = tx.objectStore("projects").getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function dbSaveProject(proj) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("projects", "readwrite");
    tx.objectStore("projects").put(proj);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function dbDeleteProject(projId) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(["projects", "files"], "readwrite");
    tx.objectStore("projects").delete(projId);
    const idx = tx.objectStore("files").index("projectId");
    const req = idx.getAllKeys(projId);
    req.onsuccess = () => {
      (req.result || []).forEach((k) => tx.objectStore("files").delete(k));
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function dbGetProjectFiles(projId) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readonly");
    const idx = tx.objectStore("files").index("projectId");
    const req = idx.getAll(projId);
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function dbSaveFile(fileRecord) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").put(fileRecord);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function dbDeleteFile(fileId) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readwrite");
    tx.objectStore("files").delete(fileId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// Estado global
let projects = [];
let activeProjectId = null;
let activeTab = "f17";
let activeFilter = "all"; // all | pending | done
let searchQuery = "";
let currentFiles = [];
let uploadTargetSubId = null;
let preparedZipBlob = null;
let preparedZipName = "";

// GPS y caché de lugar
let currentCoords = localStorage.getItem("lastGpsCoords") || "GPS no disponible";
let currentPlace = localStorage.getItem("lastGpsPlace") || "Ubicación en campo";

function getEffectivePlaceLabel() {
  const proj = projects.find((p) => p.id === activeProjectId);
  if (proj && proj.manualPlace && proj.manualPlace.trim()) {
    return proj.manualPlace.trim();
  }
  return currentPlace;
}

function updateGPS() {
  const gpsBadge = document.getElementById("camGpsBadge");
  if (!navigator.geolocation) {
    if (gpsBadge) gpsBadge.textContent = "Sin GPS";
    return;
  }
  if (gpsBadge) gpsBadge.textContent = "Buscando GPS";
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lon = pos.coords.longitude.toFixed(6);
      currentCoords = `${lat}, ${lon}`;
      localStorage.setItem("lastGpsCoords", currentCoords);
      if (gpsBadge) gpsBadge.textContent = "GPS OK";
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=14`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.address) {
            const dist = data.address.suburb || data.address.city_district || data.address.town || data.address.city || "";
            const reg = data.address.state || data.address.region || "";
            const resolved = [dist, reg].filter(Boolean).join(", ");
            if (resolved) {
              currentPlace = resolved;
              localStorage.setItem("lastGpsPlace", currentPlace);
            }
          }
        }
      } catch (e) {
        // Sin internet: usa caché local o lugar manual del proyecto
      }
    },
    () => {
      if (gpsBadge) gpsBadge.textContent = "GPS caché";
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

// Compresión y Sello de Agua
async function processImageWithWatermark(blobOrFile, applyWatermark, isHighRes) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(blobOrFile);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo procesar la imagen seleccionada."));
    };
    img.onload = async () => {
      URL.revokeObjectURL(url);
      let w = img.width;
      let h = img.height;

      if (!isHighRes && Math.max(w, h) > 1600) {
        const ratio = 1600 / Math.max(w, h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);

      if (applyWatermark) {
        const proj = projects.find((p) => p.id === activeProjectId);
        const siteName = proj ? proj.name : "SITE";
        const now = new Date();
        const dateStr = now.toLocaleDateString("es-PE");
        const timeStr = now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

        const lines = [
          siteName,
          `${dateStr} ${timeStr}`,
          currentCoords,
          getEffectivePlaceLabel()
        ];

        const fontSize = Math.max(18, Math.round(w * 0.024));
        ctx.font = `600 ${fontSize}px sans-serif`;
        ctx.textAlign = "right";
        ctx.textBaseline = "bottom";

        ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
        ctx.shadowBlur = Math.max(4, Math.round(fontSize * 0.25));
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        ctx.fillStyle = "#ffffff";

        const padX = Math.round(w * 0.02);
        const padY = Math.round(h * 0.02);
        const lineHeight = Math.round(fontSize * 1.25);

        lines.slice().reverse().forEach((line, idx) => {
          ctx.fillText(line, w - padX, h - padY - idx * lineHeight);
        });
      }

      let quality = isHighRes ? 0.95 : 0.82;
      canvas.toBlob(async (outBlob) => {
        if (!isHighRes && outBlob && outBlob.size > 1024 * 1024) {
          canvas.toBlob((smallerBlob) => resolve(smallerBlob || outBlob), "image/jpeg", 0.65);
        } else {
          resolve(outBlob);
        }
      }, "image/jpeg", quality);
    };
    img.src = url;
  });
}

// Nomenclatura estandarizada con código de carpeta y correlativo único
function buildAutoFileName(subId, ext) {
  const proj = projects.find((p) => p.id === activeProjectId);
  const subObj = ALL_SUBFOLDERS.find((s) => s.id === subId);
  const cleanSite = (proj ? proj.name : "SITE").replace(/[^a-zA-Z0-9_-]/g, "_");
  const folderCode = subObj ? subObj.code : subId.toUpperCase();
  const existingInSub = currentFiles.filter((f) => f.subId === subId);

  let maxNum = 0;
  const regex = /_(\d+)\.[^.]+$/;
  existingInSub.forEach((f) => {
    const match = f.name.match(regex);
    if (match) {
      const parsed = parseInt(match[1], 10);
      if (!isNaN(parsed) && parsed > maxNum) maxNum = parsed;
    }
  });

  const nextNum = Math.max(maxNum, existingInSub.length) + 1;
  const numStr = String(nextNum).padStart(2, "0");
  return `${cleanSite}_${folderCode}_${numStr}.${ext}`;
}

function isSubfolderCompleted(subId, proj) {
  const hasFiles = currentFiles.some((f) => f.subId === subId);
  const naList = (proj && Array.isArray(proj.naFolders)) ? proj.naFolders : [];
  return hasFiles || naList.includes(subId);
}

// Renderizado UI
function updateProgressUI() {
  const proj = projects.find((p) => p.id === activeProjectId);
  if (!proj) return;
  document.getElementById("activeProjectTitle").textContent = proj.name;

  let completedCount = 0;
  ALL_SUBFOLDERS.forEach((sub) => {
    if (isSubfolderCompleted(sub.id, proj)) completedCount++;
  });

  const pct = Math.round((completedCount / ALL_SUBFOLDERS_COUNT) * 100);
  const totalBytes = currentFiles.reduce((acc, f) => acc + (f.blob ? f.blob.size : 0), 0);
  const totalMB = (totalBytes / (1024 * 1024)).toFixed(1);

  const badge = document.getElementById("projectPctBadge");
  const bar = document.getElementById("projectProgressBar");
  const filesBadge = document.getElementById("projectFilesBadge");
  const locLabel = document.getElementById("projectLocationLabel");

  badge.textContent = `${pct}% (${completedCount}/${ALL_SUBFOLDERS_COUNT})`;
  if (filesBadge) {
    filesBadge.textContent = `${currentFiles.length} arch · ${totalMB} MB`;
  }
  if (locLabel) {
    locLabel.textContent = proj.manualPlace && proj.manualPlace.trim()
      ? `Ubicación: ${proj.manualPlace.trim()}`
      : "Ubicación: GPS automático";
  }

  bar.style.width = `${pct}%`;

  if (pct >= 100) {
    badge.classList.add("done");
    bar.classList.add("done");
  } else {
    badge.classList.remove("done");
    bar.classList.remove("done");
  }
}

function renderSavedProjects() {
  const container = document.getElementById("savedProjectsList");
  container.innerHTML = "";
  projects.forEach((p) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "saved-chip" + (p.id === activeProjectId ? " active" : "");
    chip.textContent = p.name;
    chip.onclick = () => selectProject(p.id);
    container.appendChild(chip);
  });
}

async function selectProject(projId) {
  activeProjectId = projId;
  preparedZipBlob = null;
  document.getElementById("shareReadyBar").style.display = "none";
  currentFiles = await dbGetProjectFiles(projId);
  renderSavedProjects();
  document.getElementById("activeProjectArea").style.display = "block";
  updateProgressUI();
  renderSubfolders();
}

async function toggleFolderNA(subId) {
  const proj = projects.find((p) => p.id === activeProjectId);
  if (!proj) return;
  if (!Array.isArray(proj.naFolders)) proj.naFolders = [];

  const idx = proj.naFolders.indexOf(subId);
  if (idx >= 0) {
    proj.naFolders.splice(idx, 1);
  } else {
    proj.naFolders.push(subId);
  }
  try {
    await dbSaveProject(proj);
    updateProgressUI();
    renderSubfolders();
  } catch (err) {
    alert("Error al actualizar estado N/A: " + err.message);
  }
}

function renderSubfolders() {
  revokeThumbUrls();
  const proj = projects.find((p) => p.id === activeProjectId);
  const naList = (proj && Array.isArray(proj.naFolders)) ? proj.naFolders : [];
  const container = document.getElementById("subfoldersContainer");
  container.innerHTML = "";

  const tabsEl = document.getElementById("mainTabs");
  const q = searchQuery.trim().toLowerCase();

  // Si hay texto de búsqueda, busca en las 60 carpetas; si no, filtra por pestaña activa
  let baseList = ALL_SUBFOLDERS;
  if (q) {
    tabsEl.style.opacity = "0.55";
    baseList = ALL_SUBFOLDERS.filter((s) =>
      s.name.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q) ||
      s.code.toLowerCase().includes(q)
    );
  } else {
    tabsEl.style.opacity = "1";
    if (activeTab === "f17") baseList = F17_FOLDERS;
    else if (activeTab === "formatos") baseList = FORMATOS_FOLDERS;
    else if (activeTab === "mp") baseList = MP_FOLDERS;
  }

  const list = baseList.filter((sub) => {
    const done = isSubfolderCompleted(sub.id, proj);
    if (activeFilter === "pending") return !done;
    if (activeFilter === "done") return done;
    return true;
  });

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No hay carpetas que coincidan con el filtro o búsqueda actual.";
    container.appendChild(empty);
    return;
  }

  list.forEach((sub) => {
    const subFiles = currentFiles.filter((f) => f.subId === sub.id);
    const isNA = subFiles.length === 0 && naList.includes(sub.id);

    const card = document.createElement("div");
    card.className = "sub-card" + (isNA ? " is-na" : "");

    const topDiv = document.createElement("div");
    topDiv.className = "sub-top";

    const titleDiv = document.createElement("div");
    titleDiv.className = "sub-title";
    if (q) {
      const tag = document.createElement("span");
      tag.className = "sub-tab-tag";
      tag.textContent = sub.tab.toUpperCase();
      titleDiv.appendChild(tag);
    }
    titleDiv.appendChild(document.createTextNode(sub.name));

    const statusSpan = document.createElement("span");
    if (subFiles.length > 0) {
      statusSpan.className = "sub-status status-filled";
      statusSpan.textContent = `${subFiles.length} archivo(s)`;
    } else if (isNA) {
      statusSpan.className = "sub-status status-na";
      statusSpan.textContent = "No Aplica";
    } else {
      statusSpan.className = "sub-status status-empty";
      statusSpan.textContent = "Vacía";
    }

    topDiv.appendChild(titleDiv);
    topDiv.appendChild(statusSpan);

    const descDiv = document.createElement("div");
    descDiv.className = "sub-desc";
    descDiv.textContent = sub.desc;

    const btnsDiv = document.createElement("div");
    btnsDiv.className = "sub-btns";

    const camBtn = document.createElement("button");
    camBtn.type = "button";
    camBtn.className = "btn btn-primary btn-sm";
    camBtn.textContent = "Tomar Foto";
    camBtn.onclick = () => openCamera(sub);

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "btn btn-outline btn-sm";
    upBtn.textContent = sub.id === "fmt_01" ? "Subir Foto / PDF" : "Subir Archivo";
    upBtn.onclick = () => triggerUpload(sub.id);

    const naBtn = document.createElement("button");
    naBtn.type = "button";
    naBtn.className = "btn btn-na btn-sm" + (isNA ? " active" : "");
    naBtn.textContent = isNA ? "N/A ✓" : "No Aplica";
    naBtn.title = "Marcar carpeta como No Aplica";
    naBtn.disabled = subFiles.length > 0;
    naBtn.onclick = () => toggleFolderNA(sub.id);

    btnsDiv.appendChild(camBtn);
    btnsDiv.appendChild(upBtn);
    btnsDiv.appendChild(naBtn);

    const grid = document.createElement("div");
    grid.className = "thumb-grid";

    subFiles.forEach((fileRec, idx) => {
      const item = document.createElement("div");
      item.className = "thumb-item";

      const isPdf = fileRec.type === "application/pdf" || fileRec.name.toLowerCase().endsWith(".pdf");

      if (fileRec.type.startsWith("image/")) {
        const url = URL.createObjectURL(fileRec.blob);
        activeThumbUrls.add(url);
        const img = document.createElement("img");
        img.src = url;
        img.alt = fileRec.name;
        item.appendChild(img);
      } else if (fileRec.type.startsWith("video/")) {
        const url = URL.createObjectURL(fileRec.blob);
        activeThumbUrls.add(url);
        const vid = document.createElement("video");
        vid.src = url;
        vid.muted = true;
        item.appendChild(vid);
      } else {
        const pdfDiv = document.createElement("div");
        pdfDiv.className = "pdf-badge";
        pdfDiv.textContent = (isPdf ? "PDF: " : "ARCH: ") + fileRec.name;
        item.appendChild(pdfDiv);
      }

      item.onclick = (e) => {
        if (e.target.classList.contains("del-mini")) return;
        openViewer(sub.id, idx);
      };

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "del-mini";
      delBtn.textContent = "×";
      delBtn.title = "Eliminar archivo";
      delBtn.onclick = async (e) => {
        e.stopPropagation();
        if (confirm(`¿Seguro que deseas eliminar "${fileRec.name}"?`)) {
          try {
            await dbDeleteFile(fileRec.id);
            currentFiles = currentFiles.filter((f) => f.id !== fileRec.id);
            updateProgressUI();
            renderSubfolders();
          } catch (err) {
            alert("No se pudo eliminar el archivo: " + err.message);
          }
        }
      };
      item.appendChild(delBtn);
      grid.appendChild(item);
    });

    card.appendChild(topDiv);
    card.appendChild(descDiv);
    card.appendChild(btnsDiv);
    card.appendChild(grid);
    container.appendChild(card);
  });
}

// Cámara en ráfaga + cambio de cámara
let camStream = null;
let camSubObj = null;
let camSessionFiles = [];
let lastCaptureTime = 0;
let camFacingMode = "environment";

async function startCameraStream() {
  if (camStream) {
    camStream.getTracks().forEach((t) => t.stop());
    camStream = null;
  }
  camStream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: { ideal: camFacingMode }, width: { ideal: 1920 }, height: { ideal: 1080 } },
    audio: false
  });
  const video = document.getElementById("camVideo");
  video.srcObject = camStream;
}

async function openCamera(sub) {
  camSubObj = sub;
  camSessionFiles = [];
  camFacingMode = "environment";
  document.getElementById("camSubTitle").textContent = sub.name;
  document.getElementById("camSessionCount").textContent = "0";
  document.getElementById("camLastImg").style.display = "none";
  updateGPS();

  try {
    await startCameraStream();
    document.getElementById("camModal").classList.add("open");
  } catch (err) {
    alert("No se pudo acceder a la cámara directa. Usa 'Subir Archivo' para tomar foto con la cámara nativa o elegir de galería.");
  }
}

function closeCamera() {
  if (camStream) {
    camStream.getTracks().forEach((t) => t.stop());
    camStream = null;
  }
  if (activeCamPreviewUrl) {
    URL.revokeObjectURL(activeCamPreviewUrl);
    activeCamPreviewUrl = null;
  }
  document.getElementById("camModal").classList.remove("open");
  camSubObj = null;
  updateProgressUI();
  renderSubfolders();
}

async function captureFromCamera() {
  if (!camStream || !camSubObj) return;
  const now = Date.now();
  if (now - lastCaptureTime < 450) return;
  lastCaptureTime = now;

  const video = document.getElementById("camVideo");
  if (!video.videoWidth) return;

  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = video.videoWidth;
  tempCanvas.height = video.videoHeight;
  tempCanvas.getContext("2d").drawImage(video, 0, 0);

  tempCanvas.toBlob(async (rawBlob) => {
    if (!rawBlob) return;
    try {
      const isHighRes = camSubObj.id === "f17_15";
      const finalBlob = await processImageWithWatermark(rawBlob, true, isHighRes);
      const fileName = buildAutoFileName(camSubObj.id, "jpg");

      const rec = {
        id: "file_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        projectId: activeProjectId,
        subId: camSubObj.id,
        name: fileName,
        type: "image/jpeg",
        blob: finalBlob
      };

      await dbSaveFile(rec);
      currentFiles.push(rec);
      camSessionFiles.push(rec);

      if (activeCamPreviewUrl) URL.revokeObjectURL(activeCamPreviewUrl);
      activeCamPreviewUrl = URL.createObjectURL(finalBlob);

      const previewImg = document.getElementById("camLastImg");
      previewImg.src = activeCamPreviewUrl;
      previewImg.style.display = "block";
      document.getElementById("camSessionCount").textContent = String(camSessionFiles.length);
    } catch (err) {
      alert("Error al guardar la foto (verifica el espacio disponible en el dispositivo): " + err.message);
    }
  }, "image/jpeg", 0.92);
}

window.addEventListener("keydown", (e) => {
  if (!document.getElementById("camModal").classList.contains("open")) return;
  if (e.key === "AudioVolumeUp" || e.key === "AudioVolumeDown" || e.key === "VolumeUp" || e.key === "VolumeDown") {
    e.preventDefault();
    captureFromCamera();
  }
});

// Subida desde galería / PDFs / videos
function triggerUpload(subId) {
  uploadTargetSubId = subId;
  const input = document.getElementById("fileUploadInput");
  input.accept = subId === "fmt_01" ? "image/*,application/pdf" : "image/*,video/*";
  input.value = "";
  input.click();
}

document.getElementById("fileUploadInput").onchange = async (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length || !uploadTargetSubId) return;

  const isHighRes = uploadTargetSubId === "f17_15";
  const applyWatermarkOnUpload = document.getElementById("chkWatermarkUpload").checked;

  for (const file of files) {
    try {
      let finalBlob = file;
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const autoName = buildAutoFileName(uploadTargetSubId, ext);
      let mimeType = file.type;
      if (!mimeType) {
        if (ext === "pdf") mimeType = "application/pdf";
        else if (["mp4", "mov", "webm"].includes(ext)) mimeType = "video/mp4";
        else mimeType = "image/jpeg";
      }

      if (mimeType.startsWith("image/")) {
        finalBlob = await processImageWithWatermark(file, applyWatermarkOnUpload, isHighRes);
      }

      const rec = {
        id: "file_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        projectId: activeProjectId,
        subId: uploadTargetSubId,
        name: autoName,
        type: mimeType,
        blob: finalBlob
      };

      await dbSaveFile(rec);
      currentFiles.push(rec);
    } catch (err) {
      alert(`Error al subir "${file.name}": ` + err.message);
    }
  }

  updateProgressUI();
  renderSubfolders();
};

// Visor deslizable
let viewerSubId = null;
let viewerIndex = 0;

function openViewer(subId, index) {
  viewerSubId = subId;
  viewerIndex = index;
  renderViewer();
  document.getElementById("viewerModal").classList.add("open");
}

function closeViewer() {
  revokeViewerUrl();
  document.getElementById("viewerModal").classList.remove("open");
}

function renderViewer() {
  revokeViewerUrl();
  const list = currentFiles.filter((f) => f.subId === viewerSubId);
  if (!list.length) {
    closeViewer();
    return;
  }
  if (viewerIndex >= list.length) viewerIndex = list.length - 1;
  if (viewerIndex < 0) viewerIndex = 0;

  const fileRec = list[viewerIndex];
  document.getElementById("viewerCounter").textContent = `${viewerIndex + 1} / ${list.length} · ${fileRec.name}`;

  const content = document.getElementById("viewerContent");
  content.innerHTML = "";
  activeViewerUrl = URL.createObjectURL(fileRec.blob);

  if (fileRec.type.startsWith("image/")) {
    const img = document.createElement("img");
    img.src = activeViewerUrl;
    img.alt = fileRec.name;
    content.appendChild(img);
  } else if (fileRec.type.startsWith("video/")) {
    const vid = document.createElement("video");
    vid.src = activeViewerUrl;
    vid.controls = true;
    content.appendChild(vid);
  } else {
    const link = document.createElement("a");
    link.href = activeViewerUrl;
    link.download = fileRec.name;
    link.className = "btn btn-primary";
    link.textContent = "Abrir / Descargar: " + fileRec.name;
    content.appendChild(link);
  }
}

let touchStartX = 0;
document.getElementById("viewerTouchArea").addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.getElementById("viewerTouchArea").addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 45) {
    if (diff < 0) viewerIndex++;
    else viewerIndex--;
    renderViewer();
  }
}, { passive: true });

// Generación ZIP con NO_APLICA.png y manifiesto resumen_site.json
async function buildProjectZip(onProgress) {
  if (typeof JSZip === "undefined") {
    alert("Error: La librería JSZip no está disponible. Verifica tu conexión o incluye jszip.min.js en local.");
    return null;
  }

  const proj = projects.find((p) => p.id === activeProjectId);
  if (!proj) return null;

  const naList = Array.isArray(proj.naFolders) ? proj.naFolders : [];
  const zip = new JSZip();
  const root = zip.folder(proj.name);

  let noAplicaBlob = null;
  try {
    const res = await fetch("./no_aplica.png");
    if (res.ok) {
      noAplicaBlob = await res.blob();
    }
  } catch (e) {
    console.warn("No se pudo cargar no_aplica.png:", e);
  }

  const summary = {
    site: proj.name,
    ubicacion: getEffectivePlaceLabel(),
    coordenadas_gps: currentCoords,
    fecha_exportacion: new Date().toISOString(),
    total_archivos: currentFiles.length,
    carpetas: []
  };

  const f17Root = root.folder("1. F17-CARPETA DE FOTOS");
  for (const sub of F17_FOLDERS) {
    const sf = f17Root.folder(sub.name);
    const files = currentFiles.filter((f) => f.subId === sub.id);
    if (files.length === 0) {
      if (noAplicaBlob) sf.file("NO_APLICA.png", noAplicaBlob);
      summary.carpetas.push({ seccion: "F17", codigo: sub.code, nombre: sub.name, estado: naList.includes(sub.id) ? "NO_APLICA_MARCADO" : "VACIA_NO_APLICA", archivos: [] });
    } else {
      files.forEach((f) => sf.file(f.name, f.blob));
      summary.carpetas.push({ seccion: "F17", codigo: sub.code, nombre: sub.name, estado: "COMPLETA", archivos: files.map((f) => f.name) });
    }
  }

  const fmtRoot = root.folder("2. FORMATOS MP");
  const fmtFiles = currentFiles.filter((f) => f.subId === "fmt_01");
  if (fmtFiles.length === 0) {
    if (noAplicaBlob) fmtRoot.file("NO_APLICA.png", noAplicaBlob);
    summary.carpetas.push({ seccion: "FORMATOS", codigo: "FMT-01", nombre: "2. FORMATOS MP", estado: naList.includes("fmt_01") ? "NO_APLICA_MARCADO" : "VACIA_NO_APLICA", archivos: [] });
  } else {
    fmtFiles.forEach((f) => fmtRoot.file(f.name, f.blob));
    summary.carpetas.push({ seccion: "FORMATOS", codigo: "FMT-01", nombre: "2. FORMATOS MP", estado: "COMPLETA", archivos: fmtFiles.map((f) => f.name) });
  }

  const mpRoot = root.folder("3. MANTENIMIENTO PREVENTIVO");
  for (const sub of MP_FOLDERS) {
    const sf = mpRoot.folder(sub.name);
    const files = currentFiles.filter((f) => f.subId === sub.id);
    if (files.length === 0) {
      if (noAplicaBlob) sf.file("NO_APLICA.png", noAplicaBlob);
      summary.carpetas.push({ seccion: "MP", codigo: sub.code, nombre: sub.name, estado: naList.includes(sub.id) ? "NO_APLICA_MARCADO" : "VACIA_NO_APLICA", archivos: [] });
    } else {
      files.forEach((f) => sf.file(f.name, f.blob));
      summary.carpetas.push({ seccion: "MP", codigo: sub.code, nombre: sub.name, estado: "COMPLETA", archivos: files.map((f) => f.name) });
    }
  }

  // 4. Carpeta dedicada copiando TODAS las fotos usadas en el informe Excel generado
  const matchedSlots = selectUsedPhotosForExcelReport(currentFiles);
  const usedPhotosFolderName = `4. FOTOS_USADAS_EXCEL_${proj.name}`;
  const usedPhotosRoot = root.folder(usedPhotosFolderName);
  const usedManifest = [];

  for (const item of matchedSlots) {
    usedPhotosRoot.file(item.copiedFileName, item.fileRec.blob);
    usedManifest.push({
      cuadro_excel: item.slotKey,
      hoja: item.sheet,
      celda: item.cell,
      carpeta_origen: item.sourceFolder,
      archivo_original: item.fileRec.name,
      archivo_copiado: item.copiedFileName
    });
  }

  usedPhotosRoot.file("manifiesto_fotos_usadas.json", JSON.stringify({
    site: proj.name,
    total_fotos_usadas: matchedSlots.length,
    detalle: usedManifest
  }, null, 2));

  // Genera el informe Excel del sitio y lo incluye dentro del paquete ZIP
  const excelBlob = await buildExcelWithEmbeddedPhotos(proj, matchedSlots);
  const excelFileName = `F08_F09_F10_F12_${proj.name}.xls`;
  root.file(excelFileName, excelBlob);

  summary.fotos_usadas_excel = {
    carpeta: usedPhotosFolderName,
    archivo_excel: excelFileName,
    total_copiadas: matchedSlots.length,
    detalle: usedManifest
  };

  // Incluye índice estructurado para automatización posterior (Excel F20 / auditoría)
  root.file("resumen_site.json", JSON.stringify(summary, null, 2));

  const blob = await zip.generateAsync({ type: "blob" }, (metadata) => {
    if (onProgress) onProgress(Math.round(metadata.percent));
  });
  return {
    blob,
    fileName: `${proj.name}.zip`,
    excelBlob,
    excelFileName,
    matchedSlots
  };
}

// Eventos principales
document.getElementById("btnCreateProject").onclick = async () => {
  const input = document.getElementById("newProjectName");
  const placeInput = document.getElementById("newProjectPlace");
  const name = input.value.trim();
  const manualPlace = placeInput ? placeInput.value.trim() : "";
  if (!name) return alert("Escribe un nombre para la carpeta principal.");
  try {
    const proj = { id: "proj_" + Date.now(), name, manualPlace, naFolders: [] };
    await dbSaveProject(proj);
    projects.push(proj);
    input.value = "";
    if (placeInput) placeInput.value = "";
    selectProject(proj.id);
  } catch (err) {
    alert("Error al crear el proyecto: " + err.message);
  }
};

document.getElementById("btnRenameProject").onclick = async () => {
  const proj = projects.find((p) => p.id === activeProjectId);
  if (!proj) return;
  const newName = prompt("Nuevo nombre para la carpeta principal:", proj.name);
  if (newName !== null && newName.trim()) {
    const newPlace = prompt("Ubicación manual del sitio (dejar vacío para usar GPS automático):", proj.manualPlace || "");
    try {
      proj.name = newName.trim();
      if (newPlace !== null) proj.manualPlace = newPlace.trim();
      await dbSaveProject(proj);
      renderSavedProjects();
      updateProgressUI();
    } catch (err) {
      alert("Error al actualizar el proyecto: " + err.message);
    }
  }
};

document.getElementById("btnDeleteProject").onclick = async () => {
  const proj = projects.find((p) => p.id === activeProjectId);
  if (!proj) return;
  if (confirm(`¿Eliminar toda la carpeta "${proj.name}" y sus fotos?`)) {
    try {
      await dbDeleteProject(proj.id);
      projects = projects.filter((p) => p.id !== proj.id);
      activeProjectId = projects.length ? projects[0].id : null;
      renderSavedProjects();
      if (activeProjectId) {
        selectProject(activeProjectId);
      } else {
        revokeThumbUrls();
        document.getElementById("activeProjectArea").style.display = "none";
      }
    } catch (err) {
      alert("Error al eliminar el proyecto: " + err.message);
    }
  }
};

document.getElementById("btnDownloadZip").onclick = async () => {
  const btn = document.getElementById("btnDownloadZip");
  btn.textContent = "Comprimiendo 0%...";
  btn.disabled = true;
  try {
    const res = await buildProjectZip((pct) => {
      btn.textContent = `Comprimiendo ${pct}%...`;
    });
    if (!res) return;

    const zipUrl = URL.createObjectURL(res.blob);
    const a = document.createElement("a");
    a.href = zipUrl;
    a.download = res.fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(zipUrl), 10000);
  } catch (err) {
    alert("Error al generar el ZIP: " + err.message);
  } finally {
    btn.textContent = "Descargar ZIP + Excel";
    btn.disabled = false;
  }
};

document.getElementById("btnPrepareShare").onclick = async () => {
  const btn = document.getElementById("btnPrepareShare");
  btn.textContent = "Preparando 0%...";
  btn.disabled = true;
  try {
    const res = await buildProjectZip((pct) => {
      btn.textContent = `Preparando ${pct}%...`;
    });
    if (!res) return;

    preparedZipBlob = res.blob;
    preparedZipName = res.fileName;
    document.getElementById("shareFileNameText").textContent = `${res.fileName} listo`;
    document.getElementById("shareReadyBar").style.display = "flex";
  } catch (err) {
    alert("Error al preparar el archivo para compartir: " + err.message);
  } finally {
    btn.textContent = "Compartir";
    btn.disabled = false;
  }
};

document.getElementById("btnTriggerNativeShare").onclick = async () => {
  if (!preparedZipBlob) return;
  const file = new File([preparedZipBlob], preparedZipName, { type: "application/zip" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: preparedZipName });
    } catch (e) {
      // Cancelado por el usuario
    }
  } else {
    const zipUrl = URL.createObjectURL(preparedZipBlob);
    const a = document.createElement("a");
    a.href = zipUrl;
    a.download = preparedZipName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(zipUrl), 10000);
  }
};

// Pestañas, filtros y búsqueda
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    searchQuery = "";
    document.getElementById("searchFoldersInput").value = "";
    renderSubfolders();
  };
});

document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.onclick = () => {
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderSubfolders();
  };
});

document.getElementById("searchFoldersInput").oninput = (e) => {
  searchQuery = e.target.value || "";
  renderSubfolders();
};

document.getElementById("btnClearSearch").onclick = () => {
  searchQuery = "";
  document.getElementById("searchFoldersInput").value = "";
  renderSubfolders();
};

document.getElementById("btnShutter").onclick = captureFromCamera;
document.getElementById("btnCloseCam").onclick = closeCamera;
document.getElementById("btnSwitchCam").onclick = async () => {
  camFacingMode = camFacingMode === "environment" ? "user" : "environment";
  try {
    await startCameraStream();
  } catch (err) {
    alert("No se pudo cambiar de cámara en este dispositivo.");
  }
};

document.getElementById("camLastPreview").onclick = () => {
  if (camSubObj && camSessionFiles.length > 0) {
    const subId = camSubObj.id;
    closeCamera();
    const allInSub = currentFiles.filter((f) => f.subId === subId);
    openViewer(subId, allInSub.length - 1);
  }
};

document.getElementById("btnCloseViewer").onclick = closeViewer;
document.getElementById("btnPrevPhoto").onclick = () => { viewerIndex--; renderViewer(); };
document.getElementById("btnNextPhoto").onclick = () => { viewerIndex++; renderViewer(); };
document.getElementById("btnViewerDelete").onclick = async () => {
  const list = currentFiles.filter((f) => f.subId === viewerSubId);
  const fileRec = list[viewerIndex];
  if (!fileRec) return;
  if (confirm(`¿Seguro que deseas eliminar "${fileRec.name}"?`)) {
    try {
      await dbDeleteFile(fileRec.id);
      currentFiles = currentFiles.filter((f) => f.id !== fileRec.id);
      updateProgressUI();
      renderSubfolders();
      renderViewer();
    } catch (err) {
      alert("Error al eliminar: " + err.message);
    }
  }
};

// Inicio
initDB()
  .then(async () => {
    projects = await dbGetAllProjects();
    renderSavedProjects();
    if (projects.length > 0) {
      selectProject(projects[projects.length - 1].id);
    }
  })
  .catch((err) => {
    alert("Error al inicializar la base de datos local: " + err.message);
  });


// ==============================================================================
// GENERACIÓN DE REPORTE EXCEL (F08M, F09M, F10M, F12M) + CARPETA FOTOS USADAS
// ==============================================================================
const EXCEL_REPORT_SLOTS = [
  { key: "F08_FOTO_01_ACCESO", sheet: "F08M-Mant Prev", cell: "C36", label: "Foto 01 - Acceso al sitio", sources: [{ tab: "f17", subId: "f17_04", idx: 0 }, { tab: "f17", subId: "f17_01", idx: 0 }] },
  { key: "F08_FOTO_02_PANORAMICA", sheet: "F08M-Mant Prev", cell: "J36", label: "Foto 02 - Panorámica de torre", sources: [{ tab: "f17", subId: "f17_12", idx: 0 }, { tab: "mp", subId: "mp_02", idx: 0 }] },
  { key: "F08_FOTO_03_GPS", sheet: "F08M-Mant Prev", cell: "C40", label: "Foto 03 - GPS en base de torre", sources: [{ tab: "mp", subId: "mp_18", idx: 0 }] },
  { key: "F08_FOTO_04_CONCERTINA", sheet: "F08M-Mant Prev", cell: "J40", label: "Foto 04 - Concertina / cerco", sources: [{ tab: "f17", subId: "f17_23", idx: 0 }] },
  { key: "F08_FOTO_05_PUERTA", sheet: "F08M-Mant Prev", cell: "C44", label: "Foto 05 - Puerta principal", sources: [{ tab: "f17", subId: "f17_04", idx: 1 }] },
  { key: "F08_FOTO_06_LLAVE_CHAPA", sheet: "F08M-Mant Prev", cell: "J44", label: "Foto 06 - Chapas, bisagras y llaves", sources: [{ tab: "mp", subId: "mp_08", idx: 0 }, { tab: "f17", subId: "f17_25", idx: 0 }] },
  { key: "F08_FOTO_07_LINEA_VIDA", sheet: "F08M-Mant Prev", cell: "C49", label: "Foto 07 - Línea de vida", sources: [{ tab: "f17", subId: "f17_05", idx: 1 }, { tab: "mp", subId: "mp_21", idx: 0 }] },
  { key: "F08_FOTO_08_PARARRAYOS", sheet: "F08M-Mant Prev", cell: "J49", label: "Foto 08 - Pararrayos y bajada", sources: [{ tab: "f17", subId: "f17_07", idx: 1 }] },
  { key: "F08_FOTO_09_PEDESTAL", sheet: "F08M-Mant Prev", cell: "C53", label: "Foto 09 - Pedestal de torre", sources: [{ tab: "mp", subId: "mp_03", idx: 0 }, { tab: "mp", subId: "mp_15", idx: 0 }, { tab: "f17", subId: "f17_05", idx: 0 }] },
  { key: "F08_FOTO_10_PERFILES", sheet: "F08M-Mant Prev", cell: "J53", label: "Foto 10 - Perfiles / ángulos de torre", sources: [{ tab: "f17", subId: "f17_17", idx: 0 }] },
  { key: "F08_FOTO_11_PINTURA", sheet: "F08M-Mant Prev", cell: "C57", label: "Foto 11 - Estado de pintura", sources: [{ tab: "f17", subId: "f17_17", idx: 1 }, { tab: "mp", subId: "mp_10", idx: 0 }] },
  { key: "F08_FOTO_12_PERNOS", sheet: "F08M-Mant Prev", cell: "J57", label: "Foto 12 - Pernería y torque", sources: [{ tab: "f17", subId: "f17_17", idx: 2 }] },
  { key: "F08_FOTO_13_POZOS_SPAT", sheet: "F08M-Mant Prev", cell: "C61", label: "Foto 13 - Pozos a tierra", sources: [{ tab: "mp", subId: "mp_05", idx: 0 }, { tab: "f17", subId: "f17_07", idx: 0 }] },
  { key: "F08_FOTO_14_CABLE_BARRAS", sheet: "F08M-Mant Prev", cell: "J61", label: "Foto 14 - Barras BT y engrase", sources: [{ tab: "mp", subId: "mp_12", idx: 0 }, { tab: "f17", subId: "f17_07", idx: 0 }] },
  { key: "F08_FOTO_15_MUROS", sheet: "F08M-Mant Prev", cell: "C65", label: "Foto 15 - Edificio y cercos", sources: [{ tab: "f17", subId: "f17_02", idx: 0 }, { tab: "f17", subId: "f17_18", idx: 0 }] },
  { key: "F08_FOTO_16_EXTERIOR", sheet: "F08M-Mant Prev", cell: "J65", label: "Foto 16 - Limpieza exterior 4 lados", sources: [{ tab: "mp", subId: "mp_29", idx: 0 }, { tab: "mp", subId: "mp_28", idx: 0 }, { tab: "f17", subId: "f17_02", idx: 0 }] },
  { key: "F08_FOTO_17_LIMPIEZA", sheet: "F08M-Mant Prev", cell: "C70", label: "Foto 17 - Limpieza interior del site", sources: [{ tab: "mp", subId: "mp_06", idx: 0 }, { tab: "f17", subId: "f17_13", idx: 0 }] },
  { key: "F08_FOTO_18_BALIZAJE", sheet: "F08M-Mant Prev", cell: "J70", label: "Foto 18 - Sistema de balizamiento / fanales", sources: [{ tab: "mp", subId: "mp_04", idx: 0 }, { tab: "f17", subId: "f17_09", idx: 0 }] },
  { key: "F08_FOTO_19_CARGA_OP1", sheet: "F08M-Mant Prev", cell: "C75", label: "Foto 19 - Carga Operador 1", sources: [{ tab: "mp", subId: "mp_14", idx: 2 }] },
  { key: "F08_FOTO_20_CARGA_OP2", sheet: "F08M-Mant Prev", cell: "J75", label: "Foto 20 - Carga Operador 2", sources: [{ tab: "mp", subId: "mp_14", idx: 3 }] },
  { key: "F08_FOTO_21_CARGA_OP3", sheet: "F08M-Mant Prev", cell: "C79", label: "Foto 21 - Carga Operador 3", sources: [{ tab: "mp", subId: "mp_14", idx: 4 }] },
  { key: "F08_FOTO_22_CARGA_OP4", sheet: "F08M-Mant Prev", cell: "J79", label: "Foto 22 - Carga Operador 4", sources: [{ tab: "mp", subId: "mp_14", idx: 5 }] },
  { key: "F08_FOTO_23A_TABLERO", sheet: "F08M-Mant Prev", cell: "C83", label: "Foto 23A - Mantenimiento de tableros", sources: [{ tab: "mp", subId: "mp_13", idx: 0 }, { tab: "f17", subId: "f17_03", idx: 0 }] },
  { key: "F08_FOTO_24A_CARGA_TAB", sheet: "F08M-Mant Prev", cell: "J83", label: "Foto 24A - Medición Amperios (R,S,T)", sources: [{ tab: "mp", subId: "mp_14", idx: 0 }] },
  { key: "F08_FOTO_23B_TENSION", sheet: "F08M-Mant Prev", cell: "C88", label: "Foto 23B - Medición Voltaje (RS,RT,ST)", sources: [{ tab: "mp", subId: "mp_14", idx: 1 }] },
  { key: "F08_FOTO_24B_PLATAFORMA", sheet: "F08M-Mant Prev", cell: "J88", label: "Foto 24B - Escalerillas y portacables", sources: [{ tab: "f17", subId: "f17_08", idx: 0 }, { tab: "f17", subId: "f17_06", idx: 0 }] },
  { key: "F08_FOTO_25_ESPESOR", sheet: "F08M-Mant Prev", cell: "C91", label: "Foto 25 - Prueba de espesor (mils)", sources: [{ tab: "mp", subId: "mp_10", idx: 0 }] },
  { key: "F08_FOTO_26_ADHERENCIA", sheet: "F08M-Mant Prev", cell: "J91", label: "Foto 26 - Prueba de adherencia", sources: [{ tab: "mp", subId: "mp_11", idx: 0 }] },
  { key: "F08_FOTO_27_COBERTORES", sheet: "F08M-Mant Prev", cell: "C94", label: "Foto 27 - Polímero / PVC / Radomo", sources: [{ tab: "f17", subId: "f17_26", idx: 0 }, { tab: "mp", subId: "mp_06", idx: 0 }] },
  { key: "F08_FOTO_28_SOPORTES", sheet: "F08M-Mant Prev", cell: "J94", label: "Foto 28 - Soportes en torre", sources: [{ tab: "mp", subId: "mp_22", idx: 0 }, { tab: "mp", subId: "mp_27", idx: 0 }, { tab: "f17", subId: "f17_10", idx: 0 }] },
  { key: "F08_FOTO_29A_CONTADOR1", sheet: "F08M-Mant Prev", cell: "C97", label: "Foto 29A - Contador 1", sources: [{ tab: "mp", subId: "mp_07", idx: 0 }, { tab: "f17", subId: "f17_03", idx: 0 }] },
  { key: "F08_FOTO_29B_CONTADOR2", sheet: "F08M-Mant Prev", cell: "F97", label: "Foto 29B - Contador 2", sources: [{ tab: "mp", subId: "mp_07", idx: 1 }, { tab: "f17", subId: "f17_03", idx: 1 }] },
  { key: "F08_FOTO_30A_CONTADOR3", sheet: "F08M-Mant Prev", cell: "J97", label: "Foto 30A - Contador 3", sources: [{ tab: "mp", subId: "mp_07", idx: 2 }, { tab: "f17", subId: "f17_03", idx: 2 }] },
  { key: "F08_FOTO_30B_CONTADOR4", sheet: "F08M-Mant Prev", cell: "N97", label: "Foto 30B - Contador 4", sources: [{ tab: "mp", subId: "mp_07", idx: 3 }, { tab: "f17", subId: "f17_03", idx: 3 }] },
  { key: "F08_FOTO_31A_MEDIDORES", sheet: "F08M-Mant Prev", cell: "C101", label: "Foto 31A - Medidores y suministros", sources: [{ tab: "f17", subId: "f17_03", idx: 0 }, { tab: "mp", subId: "mp_07", idx: 0 }] },
  { key: "F08_FOTO_32A_LETRERO", sheet: "F08M-Mant Prev", cell: "J101", label: "Foto 32A - Letrero del site", sources: [{ tab: "f17", subId: "f17_13", idx: 1 }] },
  { key: "F08_FOTO_31B_EPP", sheet: "F08M-Mant Prev", cell: "C106", label: "Foto 31B - Personal con EPPs y charla 5 min", sources: [{ tab: "mp", subId: "mp_01", idx: 0 }, { tab: "f17", subId: "f17_28", idx: 0 }] },
  { key: "F08_FOTO_32B_EQUIPOS", sheet: "F08M-Mant Prev", cell: "J106", label: "Foto 32B - Equipos utilizados", sources: [{ tab: "mp", subId: "mp_01", idx: 1 }] },
  { key: "F09_AZIMUTH_1", sheet: "F09M-Check List", cell: "C165", label: "F09 - Brújula / Azimuth 1", sources: [{ tab: "mp", subId: "mp_17", idx: 0 }] },
  { key: "F09_AZIMUTH_2", sheet: "F09M-Check List", cell: "H165", label: "F09 - Brújula / Azimuth 2", sources: [{ tab: "mp", subId: "mp_17", idx: 1 }] },
  { key: "F09_AZIMUTH_3", sheet: "F09M-Check List", cell: "O165", label: "F09 - Brújula / Azimuth 3", sources: [{ tab: "mp", subId: "mp_17", idx: 2 }] },
  { key: "F09_ALTURA_TORRE", sheet: "F09M-Check List", cell: "C194", label: "F09 - Altura de torre", sources: [{ tab: "mp", subId: "mp_02", idx: 0 }, { tab: "f17", subId: "f17_11", idx: 0 }] },
  { key: "F10_PISO_1", sheet: "F10M-Espacios Ocupados", cell: "C87", label: "F10 - Equipo en piso 1", sources: [{ tab: "mp", subId: "mp_16", idx: 0 }, { tab: "f17", subId: "f17_06", idx: 0 }] },
  { key: "F10_PISO_2", sheet: "F10M-Espacios Ocupados", cell: "H87", label: "F10 - Equipo en piso 2", sources: [{ tab: "mp", subId: "mp_16", idx: 1 }, { tab: "f17", subId: "f17_06", idx: 1 }] },
  { key: "F10_PISO_3", sheet: "F10M-Espacios Ocupados", cell: "M87", label: "F10 - Equipo en piso 3", sources: [{ tab: "mp", subId: "mp_16", idx: 2 }, { tab: "f17", subId: "f17_06", idx: 2 }] },
  { key: "F10_ALTURA_TORRE", sheet: "F10M-Espacios Ocupados", cell: "C137", label: "F10 - Altura torre (panorámica)", sources: [{ tab: "mp", subId: "mp_02", idx: 1 }, { tab: "f17", subId: "f17_12", idx: 0 }] },
  { key: "F10_ESQUEMA_TORRE", sheet: "F10M-Espacios Ocupados", cell: "C307", label: "F10 - Esquema / equipos en torre", sources: [{ tab: "f17", subId: "f17_10", idx: 0 }, { tab: "mp", subId: "mp_27", idx: 0 }] },
  { key: "F12_PANORAMICA", sheet: "F12M-SPAT", cell: "C57", label: "F12 - Panorámica SPAT", sources: [{ tab: "f17", subId: "f17_07", idx: 0 }, { tab: "mp", subId: "mp_05", idx: 0 }] },
  { key: "F12_MEDICION_70", sheet: "F12M-SPAT", cell: "J57", label: "F12 - Medición SPAT 70%", sources: [{ tab: "f17", subId: "f17_07", idx: 2 }] },
  { key: "F12_MEDICION_60", sheet: "F12M-SPAT", cell: "C84", label: "F12 - Medición SPAT 60%", sources: [{ tab: "f17", subId: "f17_07", idx: 3 }] },
  { key: "F12_MEDICION_50", sheet: "F12M-SPAT", cell: "J84", label: "F12 - Medición SPAT 50%", sources: [{ tab: "f17", subId: "f17_07", idx: 4 }] },
  { key: "F12_ESQUEMA_MEDICION", sheet: "F12M-SPAT", cell: "C123", label: "F12 - Esquema medición SPAT", sources: [{ tab: "f17", subId: "f17_07", idx: 5 }] },
  { key: "F12_CERTIFICADO", sheet: "F12M-SPAT", cell: "C234", label: "F12 - Certificado de calibración", sources: [{ tab: "fmt", subId: "fmt_01", idx: 0 }] }
];

function naturalSortFiles(a, b) {
  return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });
}

function selectUsedPhotosForExcelReport(filesList) {
  const imageFiles = filesList.filter((f) => f.type && f.type.startsWith("image/"));
  const bySubId = new Map();
  for (const f of imageFiles) {
    if (!bySubId.has(f.subId)) bySubId.set(f.subId, []);
    bySubId.get(f.subId).push(f);
  }
  for (const arr of bySubId.values()) {
    arr.sort(naturalSortFiles);
  }

  const usedIds = new Set();
  const matchedSlots = [];

  for (const slot of EXCEL_REPORT_SLOTS) {
    let chosen = null;
    for (const src of slot.sources) {
      const candidates = bySubId.get(src.subId) || [];
      if (!candidates.length) continue;

      if (src.idx >= 0 && src.idx < candidates.length && !usedIds.has(candidates[src.idx].id)) {
        chosen = candidates[src.idx];
        break;
      }
      const fallback = candidates.find((c) => !usedIds.has(c.id));
      if (fallback) {
        chosen = fallback;
        break;
      }
    }

    if (chosen) {
      usedIds.add(chosen.id);
      const subObj = ALL_SUBFOLDERS.find((s) => s.id === chosen.subId);
      matchedSlots.push({
        slotKey: slot.key,
        sheet: slot.sheet,
        cell: slot.cell,
        label: slot.label,
        sourceFolder: subObj ? subObj.name : chosen.subId,
        fileRec: chosen,
        copiedFileName: `${slot.key}__${chosen.name}`
      });
    }
  }

  return matchedSlots;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Genera un libro Excel (.xls SpreadsheetML multioja con fotos embebidas y tabla de auditoría)
// compatible directamente con Microsoft Excel y LibreOffice sin depender de internet.
async function buildExcelWithEmbeddedPhotos(proj, matchedSlots) {
  const sheetNames = ["PLANTILLA", "F08M-Mant Prev", "F09M-Check List", "F10M-Espacios Ocupados", "F12M-SPAT"];
  const fechaStr = new Date().toLocaleDateString("es-PE");
  const placeStr = typeof getEffectivePlaceLabel === "function" ? getEffectivePlaceLabel() : (proj.manualPlace || "Campo");

  let worksheetsXml = "";

  // Hoja 1: PLANTILLA (Datos generales + Resumen de fotos copiadas)
  worksheetsXml += `
  <Worksheet ss:Name="PLANTILLA">
    <Table>
      <Column ss:Width="180"/>
      <Column ss:Width="260"/>
      <Column ss:Width="220"/>
      <Column ss:Width="240"/>
      <Row ss:Height="28">
        <Cell ss:StyleID="sTitle"><Data ss:Type="String">REPORTE FOTOGRÁFICO MANTENIMIENTO PREVENTIVO - ${escapeXml(proj.name)}</Data></Cell>
      </Row>
      <Row><Cell ss:StyleID="sHeader"><Data ss:Type="String">NOMBRE DEL SITE</Data></Cell><Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(proj.name)}</Data></Cell></Row>
      <Row><Cell ss:StyleID="sHeader"><Data ss:Type="String">UBICACIÓN / ZONA</Data></Cell><Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(placeStr)}</Data></Cell></Row>
      <Row><Cell ss:StyleID="sHeader"><Data ss:Type="String">COORDENADAS GPS</Data></Cell><Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(currentCoords || "N/A")}</Data></Cell></Row>
      <Row><Cell ss:StyleID="sHeader"><Data ss:Type="String">FECHA DE GENERACIÓN</Data></Cell><Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(fechaStr)}</Data></Cell></Row>
      <Row><Cell ss:StyleID="sHeader"><Data ss:Type="String">FOTOS USADAS EN INFORME</Data></Cell><Cell ss:StyleID="sCell"><Data ss:Type="Number">${matchedSlots.length}</Data></Cell></Row>
      <Row/>
      <Row ss:Height="22">
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">CUADRO EXCEL</Data></Cell>
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">HOJA / CELDA</Data></Cell>
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">CARPETA ORIGEN</Data></Cell>
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">ARCHIVO COPIADO (FOTOS_USADAS)</Data></Cell>
      </Row>`;

  for (const item of matchedSlots) {
    worksheetsXml += `
      <Row>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.slotKey)}</Data></Cell>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.sheet)} (${escapeXml(item.cell)})</Data></Cell>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.sourceFolder)}</Data></Cell>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.copiedFileName)}</Data></Cell>
      </Row>`;
  }
  worksheetsXml += `</Table></Worksheet>`;

  // Hojas F08M, F09M, F10M, F12M con vistas previas y referencia exacta a cada foto usada
  for (const sName of sheetNames.slice(1)) {
    const items = matchedSlots.filter((m) => m.sheet === sName);
    worksheetsXml += `
  <Worksheet ss:Name="${escapeXml(sName)}">
    <Table>
      <Column ss:Width="180"/>
      <Column ss:Width="90"/>
      <Column ss:Width="240"/>
      <Column ss:Width="260"/>
      <Column ss:Width="260"/>
      <Row ss:Height="26">
        <Cell ss:StyleID="sTitle"><Data ss:Type="String">${escapeXml(sName)} — SITE: ${escapeXml(proj.name)}</Data></Cell>
      </Row>
      <Row ss:Height="22">
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">CÓDIGO CUADRO</Data></Cell>
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">CELDA</Data></Cell>
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">DESCRIPCIÓN</Data></Cell>
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">CARPETA DE CAMPO</Data></Cell>
        <Cell ss:StyleID="sHeader"><Data ss:Type="String">FOTO COPIADA EN CARPETA</Data></Cell>
      </Row>`;

    for (const item of items) {
      worksheetsXml += `
      <Row ss:Height="22">
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.slotKey)}</Data></Cell>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.cell)}</Data></Cell>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.label)}</Data></Cell>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.sourceFolder)}</Data></Cell>
        <Cell ss:StyleID="sCell"><Data ss:Type="String">${escapeXml(item.copiedFileName)}</Data></Cell>
      </Row>`;
    }
    worksheetsXml += `</Table></Worksheet>`;
  }

  const xmlWorkbook = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Center"/>
   <Font ss:FontName="Calibri" ss:Size="10"/>
  </Style>
  <Style ss:ID="sTitle">
   <Font ss:FontName="Calibri" ss:Size="12" ss:Bold="1" ss:Color="#FFFFFF"/>
   <Interior ss:Color="#0F766E" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="sHeader">
   <Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0F172A"/>
   <Interior ss:Color="#E2E8F0" ss:Pattern="Solid"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1"/>
   </Borders>
  </Style>
  <Style ss:ID="sCell">
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/>
    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/>
    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/>
    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/>
   </Borders>
  </Style>
 </Styles>
 ${worksheetsXml}
</Workbook>`;

  return new Blob([xmlWorkbook], { type: "application/vnd.ms-excel;charset=utf-8" });
}


// Botón dedicado: Genera el Excel y crea una carpeta local copiando todas las fotos usadas
const btnExportExcelAndFolder = document.getElementById("btnExportExcelAndFolder");
if (btnExportExcelAndFolder) {
  btnExportExcelAndFolder.onclick = async () => {
    const proj = projects.find((p) => p.id === activeProjectId);
    if (!proj) return;

    btnExportExcelAndFolder.disabled = true;
    btnExportExcelAndFolder.textContent = "Generando...";
    try {
      const matchedSlots = selectUsedPhotosForExcelReport(currentFiles);
      const excelBlob = await buildExcelWithEmbeddedPhotos(proj, matchedSlots);
      const excelFileName = `F08_F09_F10_F12_${proj.name}.xls`;

      // Si el navegador soporta File System Access API (Chrome/Edge escritorio), crea la carpeta real en disco
      if (window.showDirectoryPicker) {
        const baseDir = await window.showDirectoryPicker({ mode: "readwrite" });
        const siteDir = await baseDir.getDirectoryHandle(`REPORTE_${proj.name}`, { create: true });

        // Guardar archivo Excel
        const excelHandle = await siteDir.getFileHandle(excelFileName, { create: true });
        const excelWritable = await excelHandle.createWritable();
        await excelWritable.write(excelBlob);
        await excelWritable.close();

        // Crear subcarpeta copiando todas las fotos usadas en el informe Excel
        const usedDir = await siteDir.getDirectoryHandle(`FOTOS_USADAS_${proj.name}`, { create: true });
        for (const item of matchedSlots) {
          const photoHandle = await usedDir.getFileHandle(item.copiedFileName, { create: true });
          const photoWritable = await photoHandle.createWritable();
          await photoWritable.write(item.fileRec.blob);
          await photoWritable.close();
        }

        alert(`Listo: Se generó "${excelFileName}" y la carpeta "FOTOS_USADAS_${proj.name}" con ${matchedSlots.length} fotos copiadas.`);
      } else {
        // Fallback móvil/otros navegadores: descarga el Excel + ZIP con la carpeta de fotos usadas
        const excelUrl = URL.createObjectURL(excelBlob);
        const a = document.createElement("a");
        a.href = excelUrl;
        a.download = excelFileName;
        a.click();
        setTimeout(() => URL.revokeObjectURL(excelUrl), 10000);

        const res = await buildProjectZip();
        if (res) {
          const zipUrl = URL.createObjectURL(res.blob);
          const a2 = document.createElement("a");
          a2.href = zipUrl;
          a2.download = res.fileName;
          a2.click();
          setTimeout(() => URL.revokeObjectURL(zipUrl), 10000);
        }
      }
    } catch (err) {
      if (err && err.name !== "AbortError") {
        alert("Error al generar Excel y carpeta de fotos: " + err.message);
      }
    } finally {
      btnExportExcelAndFolder.disabled = false;
      btnExportExcelAndFolder.textContent = "Excel + Carpeta Fotos";
    }
  };
}
