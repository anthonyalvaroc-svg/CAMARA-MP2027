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

// Solicitar almacenamiento persistente
async function ensurePersistentStorage() {
  if (navigator.storage && navigator.storage.persist) {
    try {
      const persisted = await navigator.storage.persisted();
      if (!persisted) {
        await navigator.storage.persist();
      }
    } catch (e) {}
  }
}

// IndexedDB con respaldo localStorage para no bloquear nunca la creación
let db = null;
const DB_NAME = "ReportesSiteDB_v15";
const DB_VERSION = 1;
const LS_PROJECTS_KEY = "reportes_site_projects_backup_v18";

function loadProjectsBackup() {
  try {
    const raw = localStorage.getItem(LS_PROJECTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveProjectsBackup(list) {
  try {
    localStorage.setItem(LS_PROJECTS_KEY, JSON.stringify(list || []));
  } catch (e) {}
}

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
  const backup = loadProjectsBackup();
  const idx = backup.findIndex((x) => x.id === proj.id);
  if (idx >= 0) backup[idx] = proj;
  else backup.push(proj);
  saveProjectsBackup(backup);

  if (!db) return Promise.resolve();
  return new Promise((resolve, reject) => {
    try {
      const tx = db.transaction("projects", "readwrite");
      tx.objectStore("projects").put(proj);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch (e) {
      resolve();
    }
  });
}

function dbDeleteProject(projId) {
  const backup = loadProjectsBackup().filter((x) => x.id !== projId);
  saveProjectsBackup(backup);

  if (!db) return Promise.resolve();
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(["projects", "files"], "readwrite");
      tx.objectStore("projects").delete(projId);
      const idx = tx.objectStore("files").index("projectId");
      const req = idx.getAllKeys(projId);
      req.onsuccess = () => {
        (req.result || []).forEach((k) => tx.objectStore("files").delete(k));
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch (e) {
      resolve();
    }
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

function dbGetAllFilesMeta() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", "readonly");
    const req = tx.objectStore("files").getAll();
    req.onsuccess = () => {
      const all = req.result || [];
      resolve(all.map((f) => ({
        id: f.id,
        projectId: f.projectId,
        subId: f.subId,
        size: f.blob ? f.blob.size : 0
      })));
    };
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
let obsSaveTimer = null;

// Preferencia global de Sello GPS
const chkGlobalWatermark = document.getElementById("chkGlobalWatermark");
const chkWatermarkActive = document.getElementById("chkWatermarkActive");

const savedWatermarkPref = localStorage.getItem("applyGpsWatermark");
const initialWatermarkState = savedWatermarkPref === null ? true : savedWatermarkPref === "true";
chkGlobalWatermark.checked = initialWatermarkState;
chkWatermarkActive.checked = initialWatermarkState;

function syncWatermarkPref(checked) {
  chkGlobalWatermark.checked = checked;
  chkWatermarkActive.checked = checked;
  localStorage.setItem("applyGpsWatermark", String(checked));
}

chkGlobalWatermark.onchange = (e) => syncWatermarkPref(e.target.checked);
chkWatermarkActive.onchange = (e) => syncWatermarkPref(e.target.checked);

// GPS y caché de lugar
let currentCoords = localStorage.getItem("lastGpsCoords") || "GPS no disponible";
let currentPlace = localStorage.getItem("lastGpsPlace") || "Ubicación en campo";
let gpsStateLabel = "GPS activo";

function getEffectivePlaceLabel(projOverride) {
  const proj = projOverride || projects.find((p) => p.id === activeProjectId);
  if (proj && proj.manualPlace && proj.manualPlace.trim()) {
    return proj.manualPlace.trim();
  }
  return currentPlace;
}

function updateGPS() {
  const gpsBadge = document.getElementById("camGpsBadge");
  const liveStatus = document.getElementById("gpsLiveStatusText");
  if (!navigator.geolocation) {
    gpsStateLabel = "Sin GPS";
    if (gpsBadge) gpsBadge.textContent = gpsStateLabel;
    if (liveStatus) liveStatus.textContent = gpsStateLabel;
    return;
  }
  if (gpsBadge) gpsBadge.textContent = "Buscando GPS";
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lon = pos.coords.longitude.toFixed(6);
      currentCoords = `${lat}, ${lon}`;
      localStorage.setItem("lastGpsCoords", currentCoords);
      gpsStateLabel = "GPS activo";
      if (gpsBadge) gpsBadge.textContent = "GPS OK";
      if (liveStatus) liveStatus.textContent = `${gpsStateLabel} (${currentCoords})`;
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
      } catch (e) {}
    },
    () => {
      gpsStateLabel = currentCoords !== "GPS no disponible" ? "GPS activo" : "GPS en espera";
      if (gpsBadge) gpsBadge.textContent = "GPS caché";
      if (liveStatus) liveStatus.textContent = gpsStateLabel;
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

// Procesamiento de imagen y sello de agua GPS/fecha
async function processImageWithWatermark(blobOrFile, applyWatermark, isHighRes, projOverride) {
  if (isHighRes && !applyWatermark && blobOrFile instanceof Blob && blobOrFile.type === "image/jpeg") {
    return blobOrFile;
  }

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
        const proj = projOverride || projects.find((p) => p.id === activeProjectId);
        const siteName = proj ? proj.name : "SITE";
        const now = new Date();
        const dateStr = now.toLocaleDateString("es-PE");
        const timeStr = now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

        const lines = [
          siteName,
          `${dateStr} ${timeStr}`,
          currentCoords,
          getEffectivePlaceLabel(proj)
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

      const quality = isHighRes ? 0.98 : 0.82;
      canvas.toBlob((outBlob) => {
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

// Nomenclatura estandarizada sin colisiones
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

  const nextNum = maxNum + 1;
  const numStr = String(nextNum).padStart(2, "0");
  return `${cleanSite}_${folderCode}_${numStr}.${ext}`;
}

function isSubfolderCompleted(subId, proj, filesList = currentFiles) {
  const hasFiles = filesList.some((f) => f.subId === subId);
  const naList = (proj && Array.isArray(proj.naFolders)) ? proj.naFolders : [];
  return hasFiles || naList.includes(subId);
}

// Renderizado de Pantalla de Inicio (Home) igual a la imagen adjuntada
async function renderHomeProjects() {
  const container = document.getElementById("savedProjectsList");
  container.innerHTML = "";

  if (!projects.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Aún no hay carpetas creadas. Escribe el nombre del sitio arriba y pulsa Crear.";
    container.appendChild(empty);
    return;
  }

  let allFilesMeta = [];
  try {
    allFilesMeta = await dbGetAllFilesMeta();
  } catch (e) {}

  projects.forEach((p) => {
    const projFiles = allFilesMeta.filter((f) => f.projectId === p.id);
    let completedCount = 0;
    ALL_SUBFOLDERS.forEach((sub) => {
      if (isSubfolderCompleted(sub.id, p, projFiles)) completedCount++;
    });

    const pct = Math.round((completedCount / ALL_SUBFOLDERS_COUNT) * 100);
    const totalBytes = projFiles.reduce((acc, f) => acc + (f.size || 0), 0);
    const totalMB = (totalBytes / (1024 * 1024)).toFixed(1);
    const placeIndicator = (p.manualPlace && p.manualPlace.trim()) ? p.manualPlace.trim() : gpsStateLabel;

    const card = document.createElement("div");
    card.className = "site-card";

    const top = document.createElement("div");
    top.className = "site-card-top";

    const nameEl = document.createElement("div");
    nameEl.className = "site-card-name";
    nameEl.textContent = p.name;

    const metaEl = document.createElement("div");
    metaEl.className = "site-card-meta";
    metaEl.textContent = `${pct}% (${completedCount}/${ALL_SUBFOLDERS_COUNT}) · ${totalMB} MB · ${placeIndicator}`;

    top.appendChild(nameEl);
    top.appendChild(metaEl);

    const actions = document.createElement("div");
    actions.className = "site-card-actions";

    const btnOpen = document.createElement("button");
    btnOpen.type = "button";
    btnOpen.className = "btn btn-open-soft";
    btnOpen.textContent = "Abrir";
    btnOpen.onclick = () => selectProject(p.id);

    const btnEdit = document.createElement("button");
    btnEdit.type = "button";
    btnEdit.className = "btn btn-outline";
    btnEdit.textContent = "Editar";
    btnEdit.onclick = () => editProjectPrompt(p.id, true);

    const btnShare = document.createElement("button");
    btnShare.type = "button";
    btnShare.className = "btn btn-outline";
    btnShare.textContent = "Compartir";
    btnShare.onclick = () => shareProjectDirectFromHome(p.id, btnShare);

    const btnDel = document.createElement("button");
    btnDel.type = "button";
    btnDel.className = "btn btn-danger-soft";
    btnDel.textContent = "Eliminar";
    btnDel.onclick = () => deleteProjectById(p.id);

    actions.appendChild(btnOpen);
    actions.appendChild(btnEdit);
    actions.appendChild(btnShare);
    actions.appendChild(btnDel);

    card.appendChild(top);
    card.appendChild(actions);
    container.appendChild(card);
  });
}

function showHomeView() {
  revokeThumbUrls();
  activeProjectId = null;
  document.getElementById("activeProjectArea").style.display = "none";
  document.getElementById("homeView").style.display = "block";
  renderHomeProjects();
}

// Renderizado Interior del Proyecto
function updateProgressUI() {
  const proj = projects.find((p) => p.id === activeProjectId);
  if (!proj) return;
  document.getElementById("activeProjectTitle").textContent = proj.name;

  let completedCount = 0;
  ALL_SUBFOLDERS.forEach((sub) => {
    if (isSubfolderCompleted(sub.id, proj, currentFiles)) completedCount++;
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
    const placeVal = proj.manualPlace && proj.manualPlace.trim()
      ? proj.manualPlace.trim()
      : "GPS automático";
    locLabel.textContent = `Ubicación: ${placeVal}`;
    locLabel.title = `Ubicación: ${placeVal}`;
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

async function selectProject(projId) {
  activeProjectId = projId;
  preparedZipBlob = null;
  document.getElementById("shareReadyBar").style.display = "none";
  currentFiles = await dbGetProjectFiles(projId);
  document.getElementById("homeView").style.display = "none";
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
    const done = isSubfolderCompleted(sub.id, proj, currentFiles);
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

    card.appendChild(topDiv);
    card.appendChild(descDiv);

    if (sub.id === "f17_15") {
      const hintDiv = document.createElement("div");
      hintDiv.className = "sub-hint";
      hintDiv.textContent = "Sugerencia 5 MB: Para máxima resolución sin compresión web, toma las fotos con la cámara nativa del celular y cárgalas con 'Subir Archivo'.";
      card.appendChild(hintDiv);
    }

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

    card.appendChild(btnsDiv);
    card.appendChild(grid);

    if (sub.id === "fmt_01") {
      const obsWrap = document.createElement("div");
      obsWrap.className = "obs-box-wrap";

      const obsLabel = document.createElement("label");
      obsLabel.className = "obs-box-label";
      obsLabel.setAttribute("for", "txtFormatosObservaciones");
      obsLabel.textContent = "Observaciones del sitio (se guarda en bloc de notas .txt al comprimir):";

      const obsArea = document.createElement("textarea");
      obsArea.id = "txtFormatosObservaciones";
      obsArea.className = "obs-textarea";
      obsArea.placeholder = "Escribe aquí todas las observaciones encontradas en el sitio, pendientes, materiales o detalles para el informe...";
      obsArea.value = (proj && typeof proj.observations === "string") ? proj.observations : "";
      obsArea.oninput = (e) => {
        if (!proj) return;
        proj.observations = e.target.value;
        clearTimeout(obsSaveTimer);
        obsSaveTimer = setTimeout(async () => {
          try {
            await dbSaveProject(proj);
          } catch (err) {
            console.warn("No se pudo guardar observaciones:", err);
          }
        }, 350);
      };

      obsWrap.appendChild(obsLabel);
      obsWrap.appendChild(obsArea);
      card.appendChild(obsWrap);
    }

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

  const targetSub = camSubObj;
  const targetProjId = activeProjectId;
  const applyWatermark = chkWatermarkActive.checked;

  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = video.videoWidth;
  tempCanvas.height = video.videoHeight;
  tempCanvas.getContext("2d").drawImage(video, 0, 0);

  tempCanvas.toBlob(async (rawBlob) => {
    if (!rawBlob || !targetSub || !targetProjId) return;
    try {
      const isHighRes = targetSub.id === "f17_15";
      const finalBlob = await processImageWithWatermark(rawBlob, applyWatermark, isHighRes);
      const fileName = buildAutoFileName(targetSub.id, "jpg");

      const rec = {
        id: "file_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        projectId: targetProjId,
        subId: targetSub.id,
        name: fileName,
        type: "image/jpeg",
        blob: finalBlob
      };

      await dbSaveFile(rec);
      if (activeProjectId === targetProjId) {
        currentFiles.push(rec);
      }
      if (camSubObj && camSubObj.id === targetSub.id) {
        camSessionFiles.push(rec);
        if (activeCamPreviewUrl) URL.revokeObjectURL(activeCamPreviewUrl);
        activeCamPreviewUrl = URL.createObjectURL(finalBlob);

        const previewImg = document.getElementById("camLastImg");
        previewImg.src = activeCamPreviewUrl;
        previewImg.style.display = "block";
        document.getElementById("camSessionCount").textContent = String(camSessionFiles.length);
      } else {
        updateProgressUI();
        renderSubfolders();
      }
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
  const applyWatermarkOnUpload = chkWatermarkActive.checked;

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

// Abstracción unificada para empaquetar ZIP 100% offline
async function createUnifiedZipWriter() {
  if (typeof JSZip !== "undefined") {
    const jszip = new JSZip();
    return {
      async addFile(path, blobOrData) {
        jszip.file(path, blobOrData);
      },
      async generateBlob(onProgress) {
        return await jszip.generateAsync(
          { type: "blob", compression: "STORE" },
          (meta) => { if (onProgress) onProgress(Math.round(meta.percent)); }
        );
      }
    };
  }
  if (typeof NativeZipBuilder !== "undefined") {
    const nativeZip = new NativeZipBuilder();
    return {
      async addFile(path, blobOrData) {
        await nativeZip.addFile(path, blobOrData);
      },
      async generateBlob(onProgress) {
        return await nativeZip.generateBlob(onProgress);
      }
    };
  }
  throw new Error("No se encontró motor ZIP disponible.");
}

// Generación ZIP limpio (solo 1. F17, 2. FORMATOS MP, 3. MANTENIMIENTO PREVENTIVO, OBSERVACIONES y resumen_site.json)
async function buildProjectZipById(projId, onProgress) {
  const proj = projects.find((p) => p.id === projId);
  if (!proj) return null;

  const filesForProj = (projId === activeProjectId)
    ? currentFiles
    : await dbGetProjectFiles(projId);

  const naList = Array.isArray(proj.naFolders) ? proj.naFolders : [];
  const writer = await createUnifiedZipWriter();
  const rootPrefix = `${proj.name}/`;

  let noAplicaBlob = null;
  try {
    const res = await fetch("./no_aplica.png");
    if (res.ok) {
      noAplicaBlob = await res.blob();
    }
  } catch (e) {}

  const summary = {
    site: proj.name,
    ubicacion: getEffectivePlaceLabel(proj),
    coordenadas_gps: currentCoords,
    observaciones: (proj.observations || "").trim(),
    fecha_exportacion: new Date().toISOString(),
    total_archivos: filesForProj.length,
    carpetas: []
  };

  // 1. F17-CARPETA DE FOTOS
  const f17Prefix = `${rootPrefix}1. F17-CARPETA DE FOTOS/`;
  for (const sub of F17_FOLDERS) {
    const sfPrefix = `${f17Prefix}${sub.name}/`;
    const files = filesForProj.filter((f) => f.subId === sub.id);
    if (files.length === 0) {
      if (noAplicaBlob) await writer.addFile(`${sfPrefix}NO_APLICA.png`, noAplicaBlob);
      summary.carpetas.push({ seccion: "F17", codigo: sub.code, nombre: sub.name, estado: naList.includes(sub.id) ? "NO_APLICA_MARCADO" : "VACIA_NO_APLICA", archivos: [] });
    } else {
      for (const f of files) {
        await writer.addFile(`${sfPrefix}${f.name}`, f.blob);
      }
      summary.carpetas.push({ seccion: "F17", codigo: sub.code, nombre: sub.name, estado: "COMPLETA", archivos: files.map((f) => f.name) });
    }
  }

  // 2. FORMATOS MP
  const fmtPrefix = `${rootPrefix}2. FORMATOS MP/`;
  const fmtFiles = filesForProj.filter((f) => f.subId === "fmt_01");
  if (fmtFiles.length === 0) {
    if (noAplicaBlob) await writer.addFile(`${fmtPrefix}NO_APLICA.png`, noAplicaBlob);
    summary.carpetas.push({ seccion: "FORMATOS", codigo: "FMT-01", nombre: "2. FORMATOS MP", estado: naList.includes("fmt_01") ? "NO_APLICA_MARCADO" : "VACIA_NO_APLICA", archivos: [] });
  } else {
    for (const f of fmtFiles) {
      await writer.addFile(`${fmtPrefix}${f.name}`, f.blob);
    }
    summary.carpetas.push({ seccion: "FORMATOS", codigo: "FMT-01", nombre: "2. FORMATOS MP", estado: "COMPLETA", archivos: fmtFiles.map((f) => f.name) });
  }

  // 3. MANTENIMIENTO PREVENTIVO
  const mpPrefix = `${rootPrefix}3. MANTENIMIENTO PREVENTIVO/`;
  for (const sub of MP_FOLDERS) {
    const sfPrefix = `${mpPrefix}${sub.name}/`;
    const files = filesForProj.filter((f) => f.subId === sub.id);
    if (files.length === 0) {
      if (noAplicaBlob) await writer.addFile(`${sfPrefix}NO_APLICA.png`, noAplicaBlob);
      summary.carpetas.push({ seccion: "MP", codigo: sub.code, nombre: sub.name, estado: naList.includes(sub.id) ? "NO_APLICA_MARCADO" : "VACIA_NO_APLICA", archivos: [] });
    } else {
      for (const f of files) {
        await writer.addFile(`${sfPrefix}${f.name}`, f.blob);
      }
      summary.carpetas.push({ seccion: "MP", codigo: sub.code, nombre: sub.name, estado: "COMPLETA", archivos: files.map((f) => f.name) });
    }
  }

  // Bloc de notas (.txt) con observaciones del sitio
  const obsRawText = (proj.observations && proj.observations.trim()) ? proj.observations.trim() : "Sin observaciones registradas.";
  const obsTxtContent = [
    `REPORTE DE OBSERVACIONES - ${proj.name}`,
    `Ubicación: ${getEffectivePlaceLabel(proj)}`,
    `Coordenadas GPS: ${currentCoords || "N/A"}`,
    `Fecha de exportación: ${new Date().toLocaleString("es-PE")}`,
    `============================================================`,
    ``,
    obsRawText,
    ``
  ].join("\r\n");
  await writer.addFile(`${rootPrefix}OBSERVACIONES_${proj.name}.txt`, new Blob(["\ufeff" + obsTxtContent], { type: "text/plain;charset=utf-8" }));

  await writer.addFile(`${rootPrefix}resumen_site.json`, JSON.stringify(summary, null, 2));

  const blob = await writer.generateBlob(onProgress);
  return {
    blob,
    fileName: `${proj.name}.zip`
  };
}

// Acciones de Proyectos (Inicio y Detalle)
async function editProjectPrompt(projId, fromHome = false) {
  const proj = projects.find((p) => p.id === projId);
  if (!proj) return;
  const newName = prompt("Nuevo nombre para la carpeta principal:", proj.name);
  if (newName !== null && newName.trim()) {
    const newPlace = prompt("Ubicación manual del sitio (dejar vacío para usar GPS automático):", proj.manualPlace || "");
    try {
      proj.name = newName.trim();
      if (newPlace !== null) proj.manualPlace = newPlace.trim();
      await dbSaveProject(proj);
      if (fromHome) {
        renderHomeProjects();
      } else {
        updateProgressUI();
      }
    } catch (err) {
      alert("Error al actualizar el proyecto: " + err.message);
    }
  }
}

async function deleteProjectById(projId) {
  const proj = projects.find((p) => p.id === projId);
  if (!proj) return;
  if (confirm(`¿Eliminar toda la carpeta "${proj.name}" y sus fotos?`)) {
    try {
      await dbDeleteProject(proj.id);
      projects = projects.filter((p) => p.id !== proj.id);
      if (activeProjectId === proj.id) {
        showHomeView();
      } else {
        renderHomeProjects();
      }
    } catch (err) {
      alert("Error al eliminar el proyecto: " + err.message);
    }
  }
}

async function triggerShareOrDownloadBlob(blob, fileName) {
  const file = new File([blob], fileName, { type: "application/zip" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: fileName });
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
  }
  const zipUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = zipUrl;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(zipUrl), 10000);
}

async function shareProjectDirectFromHome(projId, btnEl) {
  const prevText = btnEl.textContent;
  btnEl.textContent = "0%...";
  btnEl.disabled = true;
  try {
    const res = await buildProjectZipById(projId, (pct) => {
      btnEl.textContent = `${pct}%...`;
    });
    if (!res) return;
    await triggerShareOrDownloadBlob(res.blob, res.fileName);
  } catch (err) {
    alert("Error al preparar el ZIP para compartir: " + err.message);
  } finally {
    btnEl.textContent = prevText;
    btnEl.disabled = false;
  }
}

async function handleCreateProject() {
  const input = document.getElementById("newProjectName");
  const placeInput = document.getElementById("newProjectPlace");
  const name = input.value.trim();
  const manualPlace = placeInput ? placeInput.value.trim() : "";
  if (!name) {
    alert("Escribe un nombre para la carpeta principal.");
    input.focus();
    return;
  }
  const proj = { id: "proj_" + Date.now(), name, manualPlace, observations: "", naFolders: [] };
  projects.push(proj);
  input.value = "";
  if (placeInput) placeInput.value = "";
  renderHomeProjects();
  try {
    await dbSaveProject(proj);
  } catch (err) {
    console.warn("Respaldo en IndexedDB pendiente:", err);
  }
}

document.getElementById("btnCreateProject").addEventListener("click", handleCreateProject);
document.getElementById("newProjectName").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    handleCreateProject();
  }
});
document.getElementById("newProjectPlace").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    handleCreateProject();
  }
});

document.getElementById("btnBackHome").onclick = () => showHomeView();
document.getElementById("btnRenameProject").onclick = () => editProjectPrompt(activeProjectId, false);

document.getElementById("btnDownloadZip").onclick = async () => {
  const btn = document.getElementById("btnDownloadZip");
  const prevLabel = btn.textContent;
  btn.textContent = "Comprimiendo 0%...";
  btn.disabled = true;
  try {
    const res = await buildProjectZipById(activeProjectId, (pct) => {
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
    btn.textContent = prevLabel;
    btn.disabled = false;
  }
};

document.getElementById("btnPrepareShare").onclick = async () => {
  const btn = document.getElementById("btnPrepareShare");
  btn.textContent = "Preparando 0%...";
  btn.disabled = true;
  try {
    const res = await buildProjectZipById(activeProjectId, (pct) => {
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
  await triggerShareOrDownloadBlob(preparedZipBlob, preparedZipName);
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

// Inicio en pantalla Home (carga inmediata + sincronización IndexedDB)
projects = loadProjectsBackup();
showHomeView();
ensurePersistentStorage();
updateGPS();
initDB()
  .then(async () => {
    const dbProjects = await dbGetAllProjects();
    const map = new Map();
    [...projects, ...dbProjects].forEach((p) => {
      if (p && p.id) map.set(p.id, p);
    });
    projects = Array.from(map.values());
    saveProjectsBackup(projects);
    if (!activeProjectId) {
      renderHomeProjects();
    }
  })
  .catch((err) => {
    console.warn("IndexedDB no disponible, operando con almacenamiento local:", err);
  });
