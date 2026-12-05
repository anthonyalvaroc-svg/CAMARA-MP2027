# Reportes Site MP — v16.4 Campo Pro

Paquete listo para subir a GitHub Pages (`index.html`, `styles.css`, `app.js`).

## Mejoras aplicadas
1. **Estampar fecha/GPS junto a Ubicación manual**: se integró el control `Estampar fecha/GPS` en la misma fila compacta de `Ubicación manual` (junto al botón `Crear`) para ahorrar espacio vertical en pantalla, manteniendo sincronizado el estado con la tarjeta del sitio activo.
2. **Botón "Compartir" funcional con fallbacks**: se implementó `shareSiteReport()` con generación de `.zip` (`resumen`, `checklist.csv` y `metadata.json`), verificación de `navigator.canShare({ files })`, fallback a compartir texto, copia al portapapeles y descarga automática del `.zip` cuando el navegador o contexto no permite compartir archivos directamente.
