// ==============================================================================
// GENERADOR NATIVO .XLSX (OOXML) + RESPUESTA ZIP 100% OFFLINE SIN DEPENDENCIAS
// Utiliza template_data.js (EXCEL_TEMPLATE_B64) y APIs nativas del navegador
// (DecompressionStream / CompressionStream) para funcionar sin internet ni CDN.
// ==============================================================================

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32Bytes(uint8) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < uint8.length; i++) {
    crc = CRC32_TABLE[(crc ^ uint8[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function getDosDateTime(date = new Date()) {
  const year = Math.max(1980, date.getFullYear());
  const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
  return { dosDate, dosTime };
}

// Escritor ZIP nativo puro (Store mode, ultra rápido y sin consumo extra de RAM)
// Sirve tanto para generar archivos .xlsx válidos como respaldo 100% offline si JSZip CDN no cargó.
class NativeZipBuilder {
  constructor() {
    this.entries = [];
    this.encoder = new TextEncoder();
  }

  async addFile(path, data) {
    let bytes;
    if (typeof data === "string") {
      bytes = this.encoder.encode(data);
    } else if (data instanceof Uint8Array) {
      bytes = data;
    } else if (data instanceof ArrayBuffer) {
      bytes = new Uint8Array(data);
    } else if (data instanceof Blob) {
      bytes = new Uint8Array(await data.arrayBuffer());
    } else {
      bytes = this.encoder.encode(String(data ?? ""));
    }
    this.entries.push({
      nameBytes: this.encoder.encode(path.replace(/^\/+/, "")),
      bytes,
      crc: crc32Bytes(bytes)
    });
  }

  async generateBlob(onProgress) {
    const { dosDate, dosTime } = getDosDateTime();
    const parts = [];
    const centralRecords = [];
    let offset = 0;
    const total = Math.max(1, this.entries.length);

    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      const nameLen = entry.nameBytes.length;
      const size = entry.bytes.length;

      // Local file header (30 bytes + name)
      const localHeader = new Uint8Array(30 + nameLen);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true); // version needed
      lv.setUint16(6, 0x0800, true); // UTF-8 flag
      lv.setUint16(8, 0, true); // method 0 (STORE - sin pérdida para JPEG/PNG y XML rápido)
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, entry.crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameLen, true);
      lv.setUint16(28, 0, true);
      localHeader.set(entry.nameBytes, 30);

      parts.push(localHeader, entry.bytes);

      // Central directory header (46 bytes + name)
      const cdHeader = new Uint8Array(46 + nameLen);
      const cv = new DataView(cdHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, entry.crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameLen, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cdHeader.set(entry.nameBytes, 46);
      centralRecords.push(cdHeader);

      offset += localHeader.length + size;
      if (onProgress && (i % 5 === 0 || i === total - 1)) {
        onProgress(Math.round(((i + 1) / total) * 100));
      }
    }

    const cdOffset = offset;
    let cdSize = 0;
    for (const cd of centralRecords) {
      parts.push(cd);
      cdSize += cd.length;
    }

    // End of central directory record (22 bytes)
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, this.entries.length, true);
    ev.setUint16(10, this.entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, cdOffset, true);
    ev.setUint16(20, 0, true);
    parts.push(eocd);

    return new Blob(parts, { type: "application/zip" });
  }
}

// Descomprime EXCEL_TEMPLATE_B64 desde template_data.js usando DecompressionStream nativo
let cachedParsedTemplate = null;

async function loadParsedExcelTemplate() {
  if (cachedParsedTemplate) return cachedParsedTemplate;
  if (typeof EXCEL_TEMPLATE_B64 === "undefined" || !EXCEL_TEMPLATE_B64) {
    throw new Error("No se encontró EXCEL_TEMPLATE_B64 en template_data.js");
  }

  const binStr = atob(EXCEL_TEMPLATE_B64);
  const compressed = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) {
    compressed[i] = binStr.charCodeAt(i);
  }

  if (typeof DecompressionStream !== "undefined") {
    const ds = new DecompressionStream("deflate");
    const writer = ds.writable.getWriter();
    writer.write(compressed);
    writer.close();
    const text = await new Response(ds.readable).text();
    cachedParsedTemplate = JSON.parse(text);
    return cachedParsedTemplate;
  }
  throw new Error("El navegador no soporta DecompressionStream para leer la plantilla Excel.");
}

function colIndexToLetters(idxZeroBased) {
  let n = idxZeroBased + 1;
  let str = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    str = String.fromCharCode(65 + rem) + str;
    n = Math.floor((n - 1) / 26);
  }
  return str;
}

function parseCellCoord(coord) {
  const colStr = coord.replace(/\d+/g, "");
  const rowNum = parseInt(coord.replace(/\D+/g, ""), 10) - 1;
  let colNum = 0;
  for (let i = 0; i < colStr.length; i++) {
    colNum = colNum * 26 + (colStr.charCodeAt(i) - 64);
  }
  return { row: rowNum, col: colNum - 1 };
}

function normalizeHexColor(hex) {
  if (!hex || typeof hex !== "string") return "";
  const clean = hex.replace("#", "").trim().toUpperCase();
  if (clean.length === 6) return "FF" + clean;
  if (clean.length === 8) return clean;
  return "";
}

function borderWeightToStyle(code) {
  if (code === 1) return "thin";
  if (code === 2) return "medium";
  if (code === 3) return "double";
  if (code === 5) return "thick";
  if (code === 7) return "hair";
  return "";
}

function escXml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Convierte un Blob de imagen a JPEG optimizado y devuelve { bytes, width, height }
function prepareImageForXlsx(blob, maxW, maxH) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo decodificar la imagen para Excel."));
    };
    img.onload = () => {
      URL.revokeObjectURL(url);
      let w = img.width || 800;
      let h = img.height || 600;
      const scale = Math.min(1, maxW / w, maxH / h);
      const targetW = Math.max(40, Math.round(w * scale));
      const targetH = Math.max(40, Math.round(h * scale));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);

      canvas.toBlob(async (jpegBlob) => {
        if (!jpegBlob) return reject(new Error("Fallo al comprimir JPEG para Excel."));
        const buf = await jpegBlob.arrayBuffer();
        resolve({
          bytes: new Uint8Array(buf),
          width: targetW,
          height: targetH
        });
      }, "image/jpeg", 0.84);
    };
    img.src = url;
  });
}

// Calcula el tamaño en píxeles de un rango en la plantilla (considerando celdas combinadas si existen)
function computeSlotDimensionsPx(sheetData, anchorCell) {
  const { row, col } = parseCellCoord(anchorCell);
  let r1 = row, c1 = col, r2 = row, c2 = col;

  for (const m of (sheetData.merges || [])) {
    if (m[0] <= row && row <= m[2] && m[1] <= col && col <= m[3]) {
      r1 = m[0]; c1 = m[1]; r2 = m[2]; c2 = m[3];
      break;
    }
  }

  // Si no está combinada en la plantilla, abarca un cuadro estándar de 6 columnas x 18 filas
  if (r1 === r2 && c1 === c2) {
    c2 = Math.min((sheetData.ncols || 18) - 1, c1 + 5);
    r2 = Math.min((sheetData.nrows || 300) - 1, r1 + 17);
  }

  let widthPx = 0;
  for (let c = c1; c <= c2; c++) {
    const wUnits = (sheetData.cols && sheetData.cols[String(c)]) || 2400;
    const wChars = wUnits / 256.0;
    widthPx += wChars * 7.0 + 4.0;
  }

  let heightPx = 0;
  for (let r = r1; r <= r2; r++) {
    const hTwips = (sheetData.rows_h && sheetData.rows_h[String(r)]) || 300;
    const hPts = hTwips / 20.0;
    heightPx += hPts * (96.0 / 72.0);
  }

  return {
    r1, c1, r2, c2,
    widthPx: Math.max(180, Math.min(720, Math.round(widthPx - 6))),
    heightPx: Math.max(140, Math.min(560, Math.round(heightPx - 6)))
  };
}

// Construye un archivo .xlsx nativo auténtico con todas las hojas de template_data.js
// y las fotografías incrustadas en sus celdas exactas mediante OOXML Drawings.
async function buildNativeXlsxReport(proj, matchedSlots) {
  const tpl = await loadParsedExcelTemplate();
  const sheetOrder = ["PLANTILLA", "F08M", "F09M", "F10M", "F12M"];
  const siteName = proj.name || "SITE";
  const placeLabel = typeof getEffectivePlaceLabel === "function" ? getEffectivePlaceLabel() : (proj.manualPlace || "");
  const fechaHoy = new Date().toLocaleDateString("es-PE");

  // Registro de estilos únicos para styles.xml
  const fonts = [{ bold: false, size: 10, color: "" }];
  const fontMap = new Map([["0|10|", 0]]);
  function getFontId(bold, size, color) {
    const rgb = normalizeHexColor(color);
    const key = `${bold ? 1 : 0}|${size || 10}|${rgb}`;
    if (!fontMap.has(key)) {
      fontMap.set(key, fonts.length);
      fonts.push({ bold: !!bold, size: size || 10, color: rgb });
    }
    return fontMap.get(key);
  }

  const fills = [{ type: "none" }, { type: "gray125" }];
  const fillMap = new Map([["", 0]]);
  function getFillId(bgHex) {
    const rgb = normalizeHexColor(bgHex);
    if (!rgb || rgb === "FFFFFFFF") return 0;
    if (!fillMap.has(rgb)) {
      fillMap.set(rgb, fills.length);
      fills.push({ type: "solid", color: rgb });
    }
    return fillMap.get(rgb);
  }

  const borders = [{ t: 0, r: 0, b: 0, l: 0 }];
  const borderMap = new Map([["0,0,0,0", 0]]);
  function getBorderId(bArr) {
    const arr = Array.isArray(bArr) ? bArr : [0, 0, 0, 0];
    const key = arr.join(",");
    if (!borderMap.has(key)) {
      borderMap.set(key, borders.length);
      borders.push({ t: arr[0] || 0, r: arr[1] || 0, b: arr[2] || 0, l: arr[3] || 0 });
    }
    return borderMap.get(key);
  }

  const cellXfs = [{ fontId: 0, fillId: 0, borderId: 0, hAlign: 0, vAlign: 1, wrap: 0 }];
  const xfMap = new Map([["0|0|0|0|1|0", 0]]);
  function getStyleId(cellArr) {
    // Formato de celda en template_data.js: [r, c, val, bold, size, fg, bg, hAlign, vAlign, wrap, [t,r,b,l]]
    const fId = getFontId(cellArr[3], cellArr[4], cellArr[5]);
    const flId = getFillId(cellArr[6]);
    const bId = getBorderId(cellArr[10]);
    const hA = cellArr[7] || 0;
    const vA = cellArr[8] !== undefined ? cellArr[8] : 1;
    const wr = cellArr[9] ? 1 : 0;
    const key = `${fId}|${flId}|${bId}|${hA}|${vA}|${wr}`;
    if (!xfMap.has(key)) {
      xfMap.set(key, cellXfs.length);
      cellXfs.push({ fontId: fId, fillId: flId, borderId: bId, hAlign: hA, vAlign: vA, wrap: wr });
    }
    return xfMap.get(key);
  }

  const zip = new NativeZipBuilder();
  const mediaFiles = []; // { mediaName, bytes }
  const sheetDrawings = new Map(); // sheetIdx (1-based) -> { drawingIdx, items: [...] }
  let drawingCounter = 0;

  // Preparar imágenes por hoja
  for (let sIdx = 0; sIdx < sheetOrder.length; sIdx++) {
    const sKey = sheetOrder[sIdx];
    const sData = tpl[sKey];
    if (!sData) continue;

    const slotsInSheet = matchedSlots.filter((m) => m.sheet.trim() === sData.name.trim());
    if (slotsInSheet.length > 0) {
      drawingCounter++;
      const dItems = [];
      for (const slot of slotsInSheet) {
        const dims = computeSlotDimensionsPx(sData, slot.cell);
        try {
          const imgObj = await prepareImageForXlsx(slot.fileRec.blob, dims.widthPx, dims.heightPx);
          const mediaIdx = mediaFiles.length + 1;
          const mediaName = `image${mediaIdx}.jpg`;
          mediaFiles.push({ mediaName, bytes: imgObj.bytes });
          dItems.push({
            rId: `rId${dItems.length + 1}`,
            mediaName,
            col: dims.c1,
            row: dims.r1,
            cx: imgObj.width * 9525, // 1 px = 9525 EMU
            cy: imgObj.height * 9525,
            name: slot.slotKey,
            descr: `${slot.label} (${slot.fileRec.name})`
          });
        } catch (err) {
          console.warn("Omitiendo foto en Excel:", slot.slotKey, err);
        }
      }
      if (dItems.length > 0) {
        sheetDrawings.set(sIdx + 1, { drawingIdx: drawingCounter, items: dItems });
      }
    }
  }

  // Generar XML de cada hoja
  for (let sIdx = 0; sIdx < sheetOrder.length; sIdx++) {
    const sKey = sheetOrder[sIdx];
    const sData = tpl[sKey];
    const sheetNum = sIdx + 1;

    // Clonar celdas y actualizar datos del sitio dinámicamente
    const rowsMap = new Map();
    for (const c of (sData.cells || [])) {
      const r = c[0];
      const col = c[1];
      let val = c[2];

      // Actualizar cabecera del sitio en fila 11 (index 10)
      if (r === 10 && ((sKey !== "F10M" && col === 4) || (sKey === "F10M" && col === 5))) {
        val = siteName;
      }
      // Actualizar distrito/ubicación si el usuario ingresó ubicación manual
      if (placeLabel && r === 12 && ((sKey === "PLANTILLA" && col === 18) || (sKey !== "PLANTILLA" && col === 12))) {
        val = placeLabel.toUpperCase();
      }
      // Fecha de mantenimiento en cabecera si aplica
      if (r === 16 && (col === 18 || col === 12) && typeof val === "string" && /^\d{2}\/\d{2}\/\d{4}$/.test(val.trim())) {
        val = fechaHoy;
      }

      const styleId = getStyleId(c);
      if (!rowsMap.has(r)) rowsMap.set(r, []);
      rowsMap.get(r).push({ col, val, styleId });
    }

    // Construir <cols>
    let colsXml = "<cols>";
    const colEntries = Object.entries(sData.cols || {}).sort((a, b) => Number(a[0]) - Number(b[0]));
    if (colEntries.length > 0) {
      for (const [cIdxStr, wUnits] of colEntries) {
        const c1 = Number(cIdxStr) + 1;
        const wChars = Math.max(2, (Number(wUnits) / 256.0)).toFixed(2);
        colsXml += `<col min="${c1}" max="${c1}" width="${wChars}" customWidth="1"/>`;
      }
    } else {
      colsXml += `<col min="1" max="22" width="11" customWidth="1"/>`;
    }
    colsXml += "</cols>";

    // Construir <sheetData>
    let sheetDataXml = "<sheetData>";
    const sortedRows = Array.from(rowsMap.keys()).sort((a, b) => a - b);
    for (const rIdx of sortedRows) {
      const r1 = rIdx + 1;
      const hTwips = sData.rows_h && sData.rows_h[String(rIdx)];
      const htAttr = hTwips ? ` ht="${(Number(hTwips) / 20.0).toFixed(2)}" customHeight="1"` : "";
      const cellsInRow = rowsMap.get(rIdx).sort((a, b) => a.col - b.col);

      let rowInner = "";
      for (const cell of cellsInRow) {
        const ref = `${colIndexToLetters(cell.col)}${r1}`;
        const v = cell.val;
        if (v === "" || v === null || v === undefined) {
          rowInner += `<c r="${ref}" s="${cell.styleId}"/>`;
        } else if (typeof v === "number" && Number.isFinite(v)) {
          rowInner += `<c r="${ref}" s="${cell.styleId}"><v>${v}</v></c>`;
        } else {
          const strVal = String(v);
          if (strVal.startsWith("=")) {
            rowInner += `<c r="${ref}" s="${cell.styleId}"><f>${escXml(strVal.slice(1))}</f></c>`;
          } else {
            rowInner += `<c r="${ref}" s="${cell.styleId}" t="inlineStr"><is><t xml:space="preserve">${escXml(strVal)}</t></is></c>`;
          }
        }
      }
      sheetDataXml += `<row r="${r1}"${htAttr}>${rowInner}</row>`;
    }
    sheetDataXml += "</sheetData>";

    // Construir <mergeCells>
    let mergesXml = "";
    const merges = sData.merges || [];
    if (merges.length > 0) {
      mergesXml = `<mergeCells count="${merges.length}">`;
      for (const m of merges) {
        const ref1 = `${colIndexToLetters(m[1])}${m[0] + 1}`;
        const ref2 = `${colIndexToLetters(m[3])}${m[2] + 1}`;
        mergesXml += `<mergeCell ref="${ref1}:${ref2}"/>`;
      }
      mergesXml += "</mergeCells>";
    }

    const drawingInfo = sheetDrawings.get(sheetNum);
    const drawingTagXml = drawingInfo ? `<drawing r:id="rId1"/>` : "";

    const worksheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"
           xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  ${colsXml}
  ${sheetDataXml}
  ${mergesXml}
  ${drawingTagXml}
</worksheet>`;

    await zip.addFile(`xl/worksheets/sheet${sheetNum}.xml`, worksheetXml);

    if (drawingInfo) {
      const sheetRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${drawingInfo.drawingIdx}.xml"/>
</Relationships>`;
      await zip.addFile(`xl/worksheets/_rels/sheet${sheetNum}.xml.rels`, sheetRelsXml);

      let drawingRelsInner = "";
      let anchorsXml = "";
      drawingInfo.items.forEach((item, idx) => {
        const picId = idx + 2;
        drawingRelsInner += `<Relationship Id="${item.rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${item.mediaName}"/>`;
        anchorsXml += `
  <xdr:oneCellAnchor>
    <xdr:from>
      <xdr:col>${item.col}</xdr:col>
      <xdr:colOff>28575</xdr:colOff>
      <xdr:row>${item.row}</xdr:row>
      <xdr:rowOff>28575</xdr:rowOff>
    </xdr:from>
    <xdr:ext cx="${item.cx}" cy="${item.cy}"/>
    <xdr:pic>
      <xdr:nvPicPr>
        <xdr:cNvPr id="${picId}" name="${escXml(item.name)}" descr="${escXml(item.descr)}"/>
        <xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr>
      </xdr:nvPicPr>
      <xdr:blipFill>
        <a:blip r:embed="${item.rId}"/>
        <a:stretch><a:fillRect/></a:stretch>
      </xdr:blipFill>
      <xdr:spPr>
        <a:xfrm><a:off x="0" y="0"/><a:ext cx="${item.cx}" cy="${item.cy}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
      </xdr:spPr>
    </xdr:pic>
    <xdr:clientData/>
  </xdr:oneCellAnchor>`;
      });

      const drawingRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${drawingRelsInner}
</Relationships>`;
      await zip.addFile(`xl/drawings/_rels/drawing${drawingInfo.drawingIdx}.xml.rels`, drawingRelsXml);

      const drawingXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing"
          xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
          xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  ${anchorsXml}
</xdr:wsDr>`;
      await zip.addFile(`xl/drawings/drawing${drawingInfo.drawingIdx}.xml`, drawingXml);
    }
  }

  // Añadir medios JPEG
  for (const m of mediaFiles) {
    await zip.addFile(`xl/media/${m.mediaName}`, m.bytes);
  }

  // Construir styles.xml
  const fontsXml = fonts.map((f) => {
    const colorTag = f.color ? `<color rgb="${f.color}"/>` : `<color theme="1"/>`;
    return `<font>${f.bold ? "<b/>" : ""}<sz val="${f.size}"/>${colorTag}<name val="Calibri"/></font>`;
  }).join("");

  const fillsXml = fills.map((fl) => {
    if (fl.type === "none") return `<fill><patternFill patternType="none"/></fill>`;
    if (fl.type === "gray125") return `<fill><patternFill patternType="gray125"/></fill>`;
    return `<fill><patternFill patternType="solid"><fgColor rgb="${fl.color}"/><bgColor indexed="64"/></patternFill></fill>`;
  }).join("");

  const bordersXml = borders.map((b) => {
    const side = (tag, code) => {
      const st = borderWeightToStyle(code);
      return st ? `<${tag} style="${st}"><color auto="1"/></${tag}>` : `<${tag}/>`;
    };
    return `<border>${side("left", b.l)}${side("right", b.r)}${side("top", b.t)}${side("bottom", b.b)}<diagonal/></border>`;
  }).join("");

  const hAlignMap = { 1: "left", 2: "center", 3: "right" };
  const vAlignMap = { 0: "top", 1: "center", 2: "bottom" };
  const xfsXml = cellXfs.map((xf) => {
    const hAttr = hAlignMap[xf.hAlign] ? ` horizontal="${hAlignMap[xf.hAlign]}"` : "";
    const vAttr = vAlignMap[xf.vAlign] ? ` vertical="${vAlignMap[xf.vAlign]}"` : "";
    const wAttr = xf.wrap ? ` wrapText="1"` : "";
    const alignTag = (hAttr || vAttr || wAttr) ? `<alignment${hAttr}${vAttr}${wAttr}/>` : "";
    return `<xf numFmtId="0" fontId="${xf.fontId}" fillId="${xf.fillId}" borderId="${xf.borderId}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${alignTag}</xf>`;
  }).join("");

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="${fonts.length}">${fontsXml}</fonts>
  <fills count="${fills.length}">${fillsXml}</fills>
  <borders count="${borders.length}">${bordersXml}</borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="${cellXfs.length}">${xfsXml}</cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
  await zip.addFile("xl/styles.xml", stylesXml);

  // workbook.xml y workbook.xml.rels
  let sheetsXml = "<sheets>";
  let wbRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`;

  sheetOrder.forEach((sKey, idx) => {
    const sNum = idx + 1;
    const sName = tpl[sKey].name;
    sheetsXml += `<sheet name="${escXml(sName)}" sheetId="${sNum}" r:id="rId${sNum}"/>`;
    wbRelsXml += `<Relationship Id="rId${sNum}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${sNum}.xml"/>`;
  });
  sheetsXml += "</sheets>";
  wbRelsXml += `<Relationship Id="rId${sheetOrder.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"
          xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  ${sheetsXml}
</workbook>`;
  await zip.addFile("xl/workbook.xml", workbookXml);
  await zip.addFile("xl/_rels/workbook.xml.rels", wbRelsXml);

  // [Content_Types].xml y _rels/.rels
  let overridesXml = `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>`;

  sheetOrder.forEach((_, idx) => {
    overridesXml += `\n  <Override PartName="/xl/worksheets/sheet${idx + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`;
  });
  for (const dInfo of sheetDrawings.values()) {
    overridesXml += `\n  <Override PartName="/xl/drawings/drawing${dInfo.drawingIdx}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`;
  }

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  ${overridesXml}
</Types>`;
  await zip.addFile("[Content_Types].xml", contentTypesXml);

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;
  await zip.addFile("_rels/.rels", rootRelsXml);

  const xlsxBlob = await zip.generateBlob();
  return new Blob([xlsxBlob], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
}
