# Reportes Site MP — PWA de Campo y Automatización Excel (v17.0)

Aplicación web progresiva (PWA) offline-first para captura fotográfica georreferenciada en campo, organización automática en las 60 carpetas oficiales (`F17`, `FORMATOS MP`, `MANTENIMIENTO PREVENTIVO`), registro de observaciones (`.txt`), generación de reporte Excel nativo (`.xlsx`) basado en la plantilla oficial (`PLANTILLA`, `F08M`, `F09M`, `F10M`, `F12M`) y exportación ZIP 100% offline.

## Mejoras aplicadas en v17.0

1. **Generación de libro Excel nativo (`.xlsx`) desde la PWA (`xlsx_builder.js` + `template_data.js`)**:
   - Utiliza la estructura real comprimida de la plantilla (`PLANTILLA`, `F08M-Mant Prev`, `F09M-Check List`, `F10M-Espacios Ocupados`, `F12M-SPAT`) e incrusta las fotografías en sus celdas ancla mediante OOXML Drawings sin alertas de formato incompatible en Excel.
2. **Motor ZIP 100% offline sin dependencias externas obligatorias**:
   - Si `JSZip` (CDN) no está disponible por falta de internet inicial, la app utiliza `NativeZipBuilder` en modo `STORE` (rápido, sin sobrecarga de RAM y sin pérdida de calidad en JPEG/PNG).
3. **Optimización de peso del paquete ZIP en campo**:
   - Evita triplicar el tamaño del `.zip` dejando la carpeta `4. FOTOS_USADAS_EXCEL_<SITE>` como opción configurable (desactivada por defecto).
4. **Almacenamiento persistente (`navigator.storage.persist()`)**:
   - Protege las fotografías guardadas en `IndexedDB` contra limpieza automática del sistema operativo en móviles.
5. **Guía de alta resolución (5 MB) en carpeta `F17-15`**:
   - Conserva el archivo JPEG original sin recomprimir cuando se carga desde la cámara nativa del dispositivo.
6. **Service Worker actualizado (`v17.0`) y script Python mejorado (`llenar_reporte_fotografico.py`)**:
   - `sw.js` precachea `xlsx_builder.js` y `template_data.js`, y usa *stale-while-revalidate* para recursos estáticos.
   - `llenar_reporte_fotografico.py` indexa por nombre exacto de subcarpeta (evitando colisiones con el nombre del sitio), normaliza espacios en pestañas y soporta conversión `.xls -> .xlsx` tanto con LibreOffice como con Excel COM en Windows.

## Archivos incluidos en este paquete

1. `index.html` — Interfaz principal móvil/escritorio (v17.0 Campo Pro).
2. `app.js` — Lógica completa de proyectos, IndexedDB, cámara en ráfaga, marca de agua GPS/fecha y exportación.
3. `xlsx_builder.js` — Motor OOXML nativo (`.xlsx`) con incrustación de imágenes y escritor ZIP offline.
4. `template_data.js` — Plantilla oficial Excel comprimida en Base64/zlib.
5. `sw.js` — Service Worker offline-first (v17.0).
6. `manifest.json` — Configuración PWA instalable.
7. `icon.png` — Ícono oficial (512x512).
8. `no_aplica.png` — Imagen automática para carpetas marcadas como N/A o vacías.
9. `llenar_reporte_fotografico.py` — Script Python de escritorio para generar el reporte sobre la plantilla `.xls` original.
10. `F08_F09_F10_F12_MP_GREENFIELD 2017_ANTHONNY.xls` — Plantilla oficial Excel de mantenimiento preventivo.

## Cómo subir a GitHub Pages

1. Descomprime `Reportes_Site_MP_v17.zip` y sube todos los archivos de la carpeta raíz a la rama `main` de tu repositorio en GitHub.
2. Ve a **Settings → Pages**, selecciona **Deploy from a branch** (`main` / `/root`) y guarda.
3. Abre la URL en tu celular una primera vez con señal para que el Service Worker almacene la aplicación completa en caché offline.
