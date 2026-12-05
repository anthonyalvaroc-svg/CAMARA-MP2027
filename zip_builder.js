// ==============================================================================
// ESCRITOR ZIP NATIVO 100% OFFLINE (MODO STORE SIN DEPENDENCIAS EXTERNAS)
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

      const localHeader = new Uint8Array(30 + nameLen);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, entry.crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameLen, true);
      lv.setUint16(28, 0, true);
      localHeader.set(entry.nameBytes, 30);

      parts.push(localHeader, entry.bytes);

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
