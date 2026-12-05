# Reportes Site MP - v16.1 Campo Pro

## Cambios implementados en esta actualización
1. **Ubicación manual + Estampar fecha discreto en una sola fila**: El campo de ubicación manual y la casilla compacta `Fecha/GPS` comparten la misma línea.
2. **Eliminación del botón `Excel + Carpeta Fotos`** y reordenamiento de acciones principales en **una sola fila de 4 botones**:
   - `Editar`
   - `DESCARGAR Zip`
   - `CONPARTIR`
   - `Eliminar`
3. **Pestaña 2 (`2. FORMATOS MP`) con Observaciones Autoguardadas**:
   - Cuadro de texto con autoguardado automático por carpeta/site en `localStorage`.
   - Al presionar **DESCARGAR Zip** (o **CONPARTIR**), se genera automáticamente el archivo `OBSERVACIONES_<SITE>.txt` (bloc de notas) junto con la carpeta de fotos `F17-CARPETA_DE_FOTOS` y el reporte Excel `.xlsx`.

## Cómo subirlo a GitHub Pages
1. Descomprime el archivo `Reportes_Site_MP_v16_1.zip`.
2. Sube el archivo `index.html` a la raíz de tu repositorio en GitHub (reemplazando el anterior).
3. Espera unos segundos y recarga tu página en `github.io` (limpia caché si sigue mostrando la versión anterior).
