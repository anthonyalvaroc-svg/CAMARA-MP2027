# Reportes Site MP — PWA de Campo y Automatización Excel (v16.4)

Aplicación web progresiva (PWA) offline-first para captura fotográfica georreferenciada en campo, organización automática en las 60 carpetas oficiales (`F17`, `FORMATOS MP`, `MANTENIMIENTO PREVENTIVO`), registro de observaciones (`.txt`), generación de reporte Excel (`F08M`, `F09M`, `F10M`, `F12M`) y exportación de carpeta dedicada de fotografías utilizadas.

## Archivos incluidos en este paquete

1. `index.html` — Interfaz principal móvil/escritorio (v16.4 Campo Pro).
2. `app.js` — Lógica completa (IndexedDB, cámara en ráfaga, marca de agua GPS/fecha, progreso, ZIP, Excel con fotos incrustadas optimizadas, `.txt` de observaciones y carpeta `4. FOTOS_USADAS_EXCEL_<SITE>`).
3. `sw.js` — Service Worker actualizado (v16.4) con estrategia *network-first* para actualizaciones automáticas de código y precaché offline de recursos y `JSZip`.
4. `manifest.json` — Configuración de instalación PWA en Android / iOS / Escritorio.
5. `icon.png` — Ícono oficial de la aplicación (512x512).
6. `no_aplica.png` — Imagen automática para carpetas marcadas como N/A o vacías en el ZIP.
7. `template_data.js` — Respaldo estructural en Base64 de la plantilla oficial Excel (`F08_F09_F10_F12_MP_GREENFIELD`).
8. `llenar_reporte_fotografico.py` — Script Python de escritorio compatible tanto con los ZIP generados por la PWA como con carpetas clásicas para insertar las fotos sobre la plantilla `.xls` original (`F08_F09_F10_F12_MP_GREENFIELD 2017_ANTHONNY.xls`).
9. `F08_F09_F10_F12_MP_GREENFIELD 2017_ANTHONNY.xls` — Plantilla oficial Excel de mantenimiento preventivo.

## Cómo subir a GitHub Pages

1. Descomprime este archivo ZIP y sube todos los archivos de la carpeta raíz (`index.html`, `app.js`, `sw.js`, `manifest.json`, `icon.png`, `no_aplica.png`, `template_data.js`, `README.md`) a la rama `main` de tu repositorio en GitHub.
2. Ve a **Settings → Pages**, selecciona **Deploy from a branch** (`main` / `/root`) y guarda.
3. Abre la URL generada en el celular con conexión una primera vez para que el Service Worker guarde en caché los archivos y la librería `JSZip` para uso sin conexión.

## Uso del script Python de escritorio (plantilla .xls original)

```bash
pip install openpyxl pillow
python llenar_reporte_fotografico.py --zip NOMBRE_DEL_SITE.zip --plantilla "F08_F09_F10_F12_MP_GREENFIELD 2017_ANTHONNY.xls"
```
