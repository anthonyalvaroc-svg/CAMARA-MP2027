# Reportes Site MP — PWA de Campo y Automatización Excel (v16.2)

Aplicación web progresiva (PWA) offline-first para captura fotográfica georreferenciada en campo, organización automática en las 60 carpetas oficiales (`F17`, `FORMATOS MP`, `MANTENIMIENTO PREVENTIVO`) y generación de reporte Excel (`F08M`, `F09M`, `F10M`, `F12M`) junto con la carpeta dedicada de fotografías utilizadas.

## Archivos incluidos en este paquete

1. `index.html` — Interfaz principal móvil/escritorio (v16.2 Campo Pro).
2. `app.js` — Lógica completa (IndexedDB, cámara en ráfaga, marca de agua GPS/fecha, progreso, ZIP, Excel con fotos incrustadas y exportación de carpeta `FOTOS_USADAS_<SITE>`).
3. `sw.js` — Service Worker para funcionamiento 100% sin conexión en campo.
4. `manifest.json` — Configuración de instalación PWA en Android / iOS / Escritorio.
5. `icon.png` — Ícono oficial de la aplicación (512x512).
6. `no_aplica.png` — Imagen automática para carpetas marcadas como N/A o vacías en el ZIP.
7. `template_data.js` — Datos estructurales de la plantilla oficial Excel (`F08_F09_F10_F12_MP_GREENFIELD`).
8. `llenar_reporte_fotografico.py` — Script Python de escritorio para insertar las fotos directamente sobre la plantilla `.xls` original (`F08_F09_F10_F12_MP_GREENFIELD 2017_ANTHONNY.xls`) y crear la carpeta `FOTOS_USADAS_<NOMBRE_SITE>`.

## Cómo subir a GitHub Pages

1. Sube todos los archivos de la carpeta raíz (`index.html`, `app.js`, `sw.js`, `manifest.json`, `icon.png`, `no_aplica.png`, `template_data.js`) a la rama `main` de tu repositorio en GitHub.
2. Ve a **Settings → Pages**, selecciona **Deploy from a branch** (`main` / `/root`) y guarda.
3. Abre la URL generada en el celular con conexión una primera vez para que el Service Worker guarde los archivos en caché offline.

## Uso del script Python de escritorio (opcional para plantilla .xls original)

```bash
pip install openpyxl pillow
python llenar_reporte_fotografico.py --zip NOMBRE_DEL_SITE.zip --plantilla "F08_F09_F10_F12_MP_GREENFIELD 2017_ANTHONNY.xls"
```
