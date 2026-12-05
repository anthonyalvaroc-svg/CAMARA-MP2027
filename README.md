# Reportes Site MP — PWA de Campo Offline-First (v18.0)

Aplicación web progresiva (PWA) para captura fotográfica georreferenciada en campo, organización automática en las 60 carpetas oficiales (`1. F17-CARPETA DE FOTOS`, `2. FORMATOS MP`, `3. MANTENIMIENTO PREVENTIVO`), registro de observaciones (`.txt`) y exportación a archivo `.zip` 100% offline.

## Archivos incluidos en el repositorio

1. `index.html` — Interfaz principal con vista de inicio por tarjetas de sitio y vista interna de 60 carpetas.
2. `app.js` — Lógica de proyectos, IndexedDB, cámara en ráfaga, marca de agua GPS/fecha y empaquetado ZIP.
3. `zip_builder.js` — Escritor ZIP nativo 100% offline (sin dependencias externas obligatorias).
4. `sw.js` — Service Worker offline-first (`v18.0`).
5. `manifest.json` — Configuración PWA instalable.
6. `icon.png` — Ícono oficial (512x512).
7. `no_aplica.png` — Imagen automática para carpetas marcadas como N/A o vacías.
