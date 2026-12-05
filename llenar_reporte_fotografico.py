#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Automatización de Reporte Fotográfico (F08M, F09M, F10M, F12M) - v3
Adaptado a la estructura oficial de carpetas de campo MP 2026 (1. F17: 1..29, 2. FORMATOS MP y 3. MP: 1..30)
y archivos de fotos nombrados como: <Nombre_del_Site>_<correlativo>.jpg (ej. LI_General_Astoy_01.jpg).

Funcionalidades:
  1. Lee un archivo ZIP con el carpeteo de campo (o comprime automáticamente una carpeta en ZIP
     y genera el Excel al mismo tiempo con la opción --comprimir).
  2. Detecta automáticamente el Nombre del Site desde las fotos dentro del ZIP y rellena
     la cabecera en la hoja PLANTILLA (y en F08M/F09M/F10M/F12M si no están vinculadas por fórmula).
  3. Mapea las subcarpetas numeradas (Bloque 1: 1..30 y Bloque 2: 1..29) a cada cuadro fotográfico
     de F08M, F09M, F10M y F12M, seleccionando por orden correlativo cuando una carpeta
     abastece múltiples cuadros.
  4. Crea una carpeta dedicada (`FOTOS_USADAS_<NOMBRE_SITE>`) copiando todas las fotografías
     efectivamente insertadas en el informe Excel generado (renombradas con el código de cuadro
     y su nombre original para auditoría rápida).
  5. Corrige orientación EXIF y ajusta cada foto proporcionalmente al tamaño exacto de su celda combinada.

Requisitos:
    pip install openpyxl pillow
"""

import os
import re
import sys
import json
import shutil
import zipfile
import tempfile
import subprocess
import unicodedata
from pathlib import Path
from PIL import Image, ImageOps
import openpyxl
from openpyxl.drawing.image import Image as XLImage
from openpyxl.utils import column_index_from_string


# ==============================================================================
# 1. MAPEO DE CUADROS EXCEL -> CARPETAS DEL ZIP (BLOQUE 1 Y BLOQUE 2)
# ==============================================================================
MAPA_FOTOS = {
    # ===================== HOJA: F08M-Mant Prev  =====================
    "F08_FOTO_01_ACCESO": (
        "F08M-Mant Prev", "C36:H36",
        ["4 accesos puertas", "1 caminos", "accesos", "caminos"], 0
    ),
    "F08_FOTO_02_PANORAMICA": (
        "F08M-Mant Prev", "J36:O36",
        ["12 vista panoramica de torre", "vista panoramica de torre", "2 altura de torre"], 0
    ),
    "F08_FOTO_03_GPS": (
        "F08M-Mant Prev", "C40:H40",
        ["18 gps", "gps"], 0
    ),
    "F08_FOTO_04_CONCERTINA": (
        "F08M-Mant Prev", "J40:O40",
        ["23 vista de concertina", "concertina"], 0
    ),
    "F08_FOTO_05_PUERTA": (
        "F08M-Mant Prev", "C44:H44",
        ["4 accesos puertas", "accesos puertas"], 1
    ),
    "F08_FOTO_06_LLAVE_CHAPA": (
        "F08M-Mant Prev", "J44:O44",
        ["8 aceitado en chapas y bisagras", "25 etiquetado de llaves", "chapas y bisagras"], 0
    ),
    "F08_FOTO_07_LINEA_VIDA": (
        "F08M-Mant Prev", "C49:H49",
        ["5 base de torre linea de vida", "21 aplicacion de spray", "linea de vida"], 1
    ),
    "F08_FOTO_08_PARARRAYOS": (
        "F08M-Mant Prev", "J49:O49",
        ["7 sistema de puesta a tierra", "pararrayo"], 1
    ),
    "F08_FOTO_09_PEDESTAL": (
        "F08M-Mant Prev", "C53:H53",
        ["3 medida de pedestal", "15 limpieza de pedestal", "5 base de torre linea de vida"], 0
    ),
    "F08_FOTO_10_PERFILES": (
        "F08M-Mant Prev", "J53:O53",
        ["17 estado de torre", "estado de torre"], 0
    ),
    "F08_FOTO_11_PINTURA": (
        "F08M-Mant Prev", "C57:H57",
        ["17 estado de torre", "10 prueba de espesor"], 1
    ),
    "F08_FOTO_12_PERNOS": (
        "F08M-Mant Prev", "J57:O57",
        ["17 estado de torre", "perneria"], 2
    ),
    "F08_FOTO_13_POZOS_SPAT": (
        "F08M-Mant Prev", "C61:H61",
        ["5 limpieza de pozos", "7 sistema de puesta a tierra"], 0
    ),
    "F08_FOTO_14_CABLE_BARRAS": (
        "F08M-Mant Prev", "J61:O61",
        ["12 limpieza y engrase de bt", "7 sistema de puesta a tierra"], 0
    ),
    "F08_FOTO_15_MUROS": (
        "F08M-Mant Prev", "C65:H65",
        ["2 edificio cercos", "18 vista panoramica de la estacion por dentro y fuera"], 0
    ),
    "F08_FOTO_16_EXTERIOR": (
        "F08M-Mant Prev", "J65:O65",
        ["29 vista de limpieza exterior 4 lados", "28 vista de azotea", "2 edificio cercos"], 0
    ),
    "F08_FOTO_17_LIMPIEZA": (
        "F08M-Mant Prev", "C70:H70",
        ["6 limpieza del site y polimero", "13 vista de site general"], 0
    ),
    "F08_FOTO_18_BALIZAJE": (
        "F08M-Mant Prev", "J70:O70",
        ["4 limpieza de fanales", "9 sistema de balizamiento"], 0
    ),
    "F08_FOTO_19_CARGA_OP1": (
        "F08M-Mant Prev", "C75:H75",
        ["14 medicion de tableros"], 2
    ),
    "F08_FOTO_20_CARGA_OP2": (
        "F08M-Mant Prev", "J75:O75",
        ["14 medicion de tableros"], 3
    ),
    "F08_FOTO_21_CARGA_OP3": (
        "F08M-Mant Prev", "C79:H79",
        ["14 medicion de tableros"], 4
    ),
    "F08_FOTO_22_CARGA_OP4": (
        "F08M-Mant Prev", "J79:O79",
        ["14 medicion de tableros"], 5
    ),
    "F08_FOTO_23A_TABLERO": (
        "F08M-Mant Prev", "C83:H83",
        ["13 mantenimiento de tableros", "3 medidor tableros contadores"], 0
    ),
    "F08_FOTO_24A_CARGA_TAB": (
        "F08M-Mant Prev", "J83:O83",
        ["14 medicion de tableros"], 0
    ),
    "F08_FOTO_23B_TENSION": (
        "F08M-Mant Prev", "C88:H88",
        ["14 medicion de tableros"], 1
    ),
    "F08_FOTO_24B_PLATAFORMA": (
        "F08M-Mant Prev", "J88:O88",
        ["8 portacables escalerillas rack", "6 equipos en piso losas"], 0
    ),
    "F08_FOTO_25_ESPESOR": (
        "F08M-Mant Prev", "C91:H91",
        ["10 prueba de espesor", "prueba de espesor"], 0
    ),
    "F08_FOTO_26_ADHERENCIA": (
        "F08M-Mant Prev", "J91:O91",
        ["11 prueba de adherencia", "prueba de adherencia"], 0
    ),
    "F08_FOTO_27_COBERTORES": (
        "F08M-Mant Prev", "C94:H94",
        ["26 estado de polimero pvc persiana radomo", "6 limpieza del site y polimero"], 0
    ),
    "F08_FOTO_28_SOPORTES": (
        "F08M-Mant Prev", "J94:O94",
        ["22 soportes vacios en torre", "27 altura soporte ocupados", "10 equipos en torre"], 0
    ),
    "F08_FOTO_29A_CONTADOR1": (
        "F08M-Mant Prev", "C97:E97",
        ["7 trabajo en contador", "3 medidor tableros contadores"], 0
    ),
    "F08_FOTO_29B_CONTADOR2": (
        "F08M-Mant Prev", "F97:H97",
        ["7 trabajo en contador", "3 medidor tableros contadores"], 1
    ),
    "F08_FOTO_30A_CONTADOR3": (
        "F08M-Mant Prev", "J97:L97",
        ["7 trabajo en contador", "3 medidor tableros contadores"], 2
    ),
    "F08_FOTO_30B_CONTADOR4": (
        "F08M-Mant Prev", "N97:O97",
        ["7 trabajo en contador", "3 medidor tableros contadores"], 3
    ),
    "F08_FOTO_31A_MEDIDORES": (
        "F08M-Mant Prev", "C101:H101",
        ["3 medidor tableros contadores", "7 trabajo en contador"], 0
    ),
    "F08_FOTO_32A_LETRERO": (
        "F08M-Mant Prev", "J101:O101",
        ["13 vista de site general", "letrero"], 1
    ),
    "F08_FOTO_31B_EPP": (
        "F08M-Mant Prev", "C106:H106",
        ["1 personal con epps equipos utilizados", "28 fotos de gestion ambiental"], 0
    ),
    "F08_FOTO_32B_EQUIPOS": (
        "F08M-Mant Prev", "J106:O106",
        ["1 personal con epps equipos utilizados"], 1
    ),

    # ===================== HOJA: F09M-Check List =====================
    "F09_AZIMUTH_1": (
        "F09M-Check List", "C165:G178",
        ["17 brujula", "brujula"], 0
    ),
    "F09_AZIMUTH_2": (
        "F09M-Check List", "H165:N178",
        ["17 brujula", "brujula"], 1
    ),
    "F09_AZIMUTH_3": (
        "F09M-Check List", "O165:R178",
        ["17 brujula", "brujula"], 2
    ),
    "F09_ALTURA_TORRE": (
        "F09M-Check List", "C194:R215",
        ["2 altura de torre", "11 vista encima de torre"], 0
    ),

    # ===================== HOJA: F10M-Espacios Ocupados =====================
    "F10_PISO_1": (
        "F10M-Espacios Ocupados", "C87:G108",
        ["16 mantenimiento y medidas de equipos en piso", "6 equipos en piso losas"], 0
    ),
    "F10_PISO_2": (
        "F10M-Espacios Ocupados", "H87:L108",
        ["16 mantenimiento y medidas de equipos en piso", "6 equipos en piso losas"], 1
    ),
    "F10_PISO_3": (
        "F10M-Espacios Ocupados", "M87:Q108",
        ["16 mantenimiento y medidas de equipos en piso", "6 equipos en piso losas"], 2
    ),
    "F10_ALTURA_TORRE": (
        "F10M-Espacios Ocupados", "C137:Q303",
        ["2 altura de torre", "12 vista panoramica de torre"], 1
    ),
    "F10_ESQUEMA_TORRE": (
        "F10M-Espacios Ocupados", "C307:Q463",
        ["10 equipos en torre", "27 altura soporte ocupados", "esquema"], 0
    ),

    # ===================== HOJA: F12M-SPAT =====================
    "F12_PANORAMICA": (
        "F12M-SPAT", "C57:H80",
        ["7 sistema de puesta a tierra", "5 limpieza de pozos"], 0
    ),
    "F12_MEDICION_70": (
        "F12M-SPAT", "J57:O80",
        ["7 sistema de puesta a tierra"], 2
    ),
    "F12_MEDICION_60": (
        "F12M-SPAT", "C84:H104",
        ["7 sistema de puesta a tierra"], 3
    ),
    "F12_MEDICION_50": (
        "F12M-SPAT", "J84:O104",
        ["7 sistema de puesta a tierra"], 4
    ),
    "F12_ESQUEMA_MEDICION": (
        "F12M-SPAT", "C123:O223",
        ["esquema de medicion", "7 sistema de puesta a tierra"], 5
    ),
    "F12_CERTIFICADO": (
        "F12M-SPAT", "C234:O280",
        ["certificado", "calibracion"], 0
    ),
}

EXTENSIONES_IMAGEN = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}


# ==============================================================================
# 2. UTILIDADES DE TEXTO, CONVERSIÓN Y CÁLCULO DE DIMENSIONES
# ==============================================================================
def normalizar(texto: str) -> str:
    """Elimina tildes, símbolos y espacios múltiples para emparejar carpetas."""
    texto = unicodedata.normalize("NFD", texto)
    texto = "".join(c for c in texto if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", texto.lower()).strip()


def orden_natural(texto: str):
    """Permite ordenar correlativos correctamente: _1, _2, ..., _10, _11."""
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", texto)]


def detectar_nombre_site(rutas_imagenes: list) -> str:
    """
    Extrae el Nombre del Site desde los nombres de foto con formato:
    - PWA Campo: <Nombre_del_Site>_<F17-01|MP-01|FMT-01>_<correlativo>.jpg
    - Clásico: <Nombre_del_Site>_<correlativo>.jpg
    """
    conteo = {}
    for p in rutas_imagenes:
        stem = p.stem
        # Ignorar copias de auditoría con doble guion bajo
        if "__" in stem:
            continue
        m_pwa = re.match(r"^(.+?)_(?:F17|MP|FMT)-\d{2}_\d{1,4}$", stem, re.IGNORECASE)
        if m_pwa:
            candidato = m_pwa.group(1).strip(" _-")
        else:
            m = re.match(r"^(.+?)[_\-\s]+(\d{1,4})$", stem)
            candidato = m.group(1).strip(" _-") if m else ""
        if len(candidato) >= 3:
            conteo[candidato] = conteo.get(candidato, 0) + 1
    if not conteo:
        return ""
    return max(conteo.items(), key=lambda kv: kv[1])[0]


def convertir_xls_a_xlsx(ruta_xls: Path, carpeta_trabajo: Path) -> Path:
    """Convierte .xls a .xlsx usando LibreOffice headless si la plantilla es .xls."""
    if ruta_xls.suffix.lower() == ".xlsx":
        destino = carpeta_trabajo / ruta_xls.name
        shutil.copy2(ruta_xls, destino)
        return destino

    libreoffice = shutil.which("libreoffice") or shutil.which("soffice")
    if not libreoffice:
        # Intento automático en Windows mediante Microsoft Excel COM (pywin32)
        try:
            import win32com.client  # type: ignore
            excel = win32com.client.DispatchEx("Excel.Application")
            excel.Visible = False
            excel.DisplayAlerts = False
            wb_com = excel.Workbooks.Open(str(ruta_xls.resolve()))
            ruta_xlsx = (carpeta_trabajo / (ruta_xls.stem + ".xlsx")).resolve()
            wb_com.SaveAs(str(ruta_xlsx), FileFormat=51)  # 51 = xlOpenXMLWorkbook (.xlsx)
            wb_com.Close(False)
            excel.Quit()
            if ruta_xlsx.exists():
                return ruta_xlsx
        except Exception:
            pass
        raise RuntimeError(
            "La plantilla es .xls y no se encontró LibreOffice ni Excel COM.\n"
            "Guarda la plantilla como .xlsx en Excel o instala LibreOffice."
        )

    subprocess.run(
        [libreoffice, "--headless", "--convert-to", "xlsx", "--outdir", str(carpeta_trabajo), str(ruta_xls)],
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    ruta_xlsx = carpeta_trabajo / (ruta_xls.stem + ".xlsx")
    if not ruta_xlsx.exists():
        raise FileNotFoundError(f"No se pudo generar el archivo convertido: {ruta_xlsx}")
    return ruta_xlsx


def medir_rango_en_pixeles(ws, rango: str, margen_px: int = 6):
    """Calcula el ancho y alto disponible en píxeles de un rango combinado en Excel."""
    inicio, fin = rango.split(":")
    col_ini = column_index_from_string(re.sub(r"\d+", "", inicio))
    row_ini = int(re.sub(r"\D+", "", inicio))
    col_fin = column_index_from_string(re.sub(r"\d+", "", fin))
    row_fin = int(re.sub(r"\D+", "", fin))

    ancho_px = 0.0
    for c in range(col_ini, col_fin + 1):
        letra = openpyxl.utils.get_column_letter(c)
        w_chars = ws.column_dimensions[letra].width
        if w_chars is None:
            w_chars = 8.43
        ancho_px += w_chars * 7.0 + 5.0

    alto_px = 0.0
    for r in range(row_ini, row_fin + 1):
        h_pts = ws.row_dimensions[r].height
        if h_pts is None:
            h_pts = 15.0
        alto_px += h_pts * (96.0 / 72.0)

    return max(20, int(ancho_px - margen_px)), max(20, int(alto_px - margen_px)), inicio


def preparar_imagen_ajustada(ruta_img: Path, max_w: int, max_h: int, carpeta_temp: Path, tag: str) -> Path:
    """Corrige orientación EXIF y redimensiona proporcionalmente sin deformar."""
    with Image.open(ruta_img) as im:
        im = ImageOps.exif_transpose(im)
        if im.mode in ("RGBA", "P"):
            fondo = Image.new("RGB", im.size, (255, 255, 255))
            if im.mode == "RGBA":
                fondo.paste(im, mask=im.split()[3])
            else:
                fondo.paste(im)
            im = fondo
        elif im.mode != "RGB":
            im = im.convert("RGB")

        im.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
        salida = carpeta_temp / f"{tag}.jpg"
        im.save(salida, format="JPEG", quality=88, optimize=True)
        return salida


# ==============================================================================
# 3. INDEXACIÓN POR CARPETAS Y CORRELATIVOS DEL ZIP
# ==============================================================================
def indexar_carpetas_zip(ruta_zip: Path, carpeta_extraccion: Path):
    """
    Extrae el ZIP y agrupa las imágenes por carpeta padre inmediata,
    ordenadas por número correlativo natural (_01, _02, _03...).
    """
    with zipfile.ZipFile(ruta_zip, "r") as zf:
        zf.extractall(carpeta_extraccion)

    carpetas = {}
    todas_fotos = []

    for root, _, files in os.walk(carpeta_extraccion):
        rel_check = str(Path(root).relative_to(carpeta_extraccion))
        if "FOTOS_USADAS" in rel_check.upper():
            continue
        imgs_dir = []
        for f in files:
            if Path(f).suffix.lower() in EXTENSIONES_IMAGEN and not f.startswith("._"):
                imgs_dir.append(Path(root) / f)

        if imgs_dir:
            imgs_dir.sort(key=lambda p: orden_natural(p.name))
            todas_fotos.extend(imgs_dir)
            rel_dir = str(Path(root).relative_to(carpeta_extraccion))
            leaf_name = Path(root).name
            clave_dir = normalizar(leaf_name)
            if clave_dir not in carpetas:
                carpetas[clave_dir] = {"nombre_orig": rel_dir, "fotos": []}
            carpetas[clave_dir]["fotos"].extend(imgs_dir)

    return carpetas, todas_fotos


def seleccionar_foto_de_carpetas(carpetas: dict, patrones_carpeta: list, indice_correlativo: int, usadas: set):
    """
    Busca la carpeta que coincida con alguno de los patrones (en orden de prioridad)
    y toma la foto en la posición `indice_correlativo` (0 = primera, 1 = segunda, etc.).
    """
    for patron in patrones_carpeta:
        patron_norm = normalizar(patron)
        mejor_clave = None
        mejor_score = 0

        for clave_dir in carpetas:
            if re.search(r"(?:^|\s)" + re.escape(patron_norm) + r"(?:$|\s)", clave_dir):
                score = 100 + len(patron_norm)
            elif patron_norm in clave_dir:
                score = 50 + len(patron_norm)
            else:
                score = 0

            if score > mejor_score:
                mejor_score = score
                mejor_clave = clave_dir

        if mejor_clave is not None:
            fotos_carpeta = carpetas[mejor_clave]["fotos"]
            if not fotos_carpeta:
                continue

            if 0 <= indice_correlativo < len(fotos_carpeta):
                candidata = fotos_carpeta[indice_correlativo]
                if candidata not in usadas:
                    usadas.add(candidata)
                    return candidata

            for candidata in fotos_carpeta:
                if candidata not in usadas:
                    usadas.add(candidata)
                    return candidata

    return None


# ==============================================================================
# 4. COMPRESIÓN DE CARPETA A ZIP + GENERACIÓN DE EXCEL + COPIA FOTOS USADAS
# ==============================================================================
def comprimir_carpeta_a_zip(carpeta_origen: str, ruta_zip_destino: str) -> str:
    """Comprime toda la estructura de carpetas de fotos en un archivo .zip."""
    origen = Path(carpeta_origen).resolve()
    destino = Path(ruta_zip_destino).resolve()
    if not origen.is_dir():
        raise NotADirectoryError(f"No existe la carpeta de fotos: {origen}")

    with zipfile.ZipFile(destino, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, _, files in os.walk(origen):
            for f in sorted(files, key=orden_natural):
                full_path = Path(root) / f
                arcname = full_path.relative_to(origen)
                zf.write(full_path, arcname)

    print(f"[ZIP] Carpeta '{origen.name}' comprimida en: {destino}")
    return str(destino)


def generar_reporte_excel(ruta_plantilla: str, ruta_zip: str, ruta_salida: str = None, carpeta_fotos_usadas: str = None):
    plantilla = Path(ruta_plantilla).resolve()
    archivo_zip = Path(ruta_zip).resolve()

    if not plantilla.exists():
        raise FileNotFoundError(f"No existe la plantilla: {plantilla}")
    if not archivo_zip.exists():
        raise FileNotFoundError(f"No existe el archivo ZIP: {archivo_zip}")

    with tempfile.TemporaryDirectory(prefix="telecom_jad_") as tmp:
        tmp_dir = Path(tmp)
        dir_zip = tmp_dir / "fotos_zip"
        dir_proc = tmp_dir / "fotos_procesadas"
        dir_zip.mkdir(parents=True, exist_ok=True)
        dir_proc.mkdir(parents=True, exist_ok=True)

        print(f"[1/4] Preparando plantilla: {plantilla.name}")
        xlsx_trabajo = convertir_xls_a_xlsx(plantilla, tmp_dir)
        wb = openpyxl.load_workbook(xlsx_trabajo)

        print(f"[2/4] Extrayendo e indexando carpetas de: {archivo_zip.name}")
        carpetas, todas_fotos = indexar_carpetas_zip(archivo_zip, dir_zip)
        nombre_site = detectar_nombre_site(todas_fotos)
        print(f"      -> {len(todas_fotos)} fotos en {len(carpetas)} carpetas detectadas.")
        if nombre_site:
            print(f"      -> Nombre del Site detectado: {nombre_site}")
            if "PLANTILLA" in wb.sheetnames:
                wb["PLANTILLA"]["E11"] = nombre_site
            for h, celda in [("F08M-Mant Prev", "E11"), ("F09M-Check List", "E11"),
                             ("F10M-Espacios Ocupados", "F11"), ("F12M-SPAT", "E11")]:
                if h in wb.sheetnames:
                    val = str(wb[h][celda].value or "")
                    if not val.startswith("="):
                        wb[h][celda] = nombre_site

        sufijo_site = nombre_site if nombre_site else archivo_zip.stem
        if ruta_salida is None:
            salida = archivo_zip.parent / f"F08_F09_F10_F12_{sufijo_site}.xlsx"
        else:
            salida = Path(ruta_salida).resolve()

        # Carpeta dedicada donde se copiarán todas las fotos usadas en el Excel
        if carpeta_fotos_usadas is None:
            dir_usadas = salida.parent / f"FOTOS_USADAS_{sufijo_site}"
        else:
            dir_usadas = Path(carpeta_fotos_usadas).resolve()

        if dir_usadas.exists():
            shutil.rmtree(dir_usadas)
        dir_usadas.mkdir(parents=True, exist_ok=True)

        print("[3/4] Insertando fotografías en los cuadros y copiándolas a carpeta de auditoría...")
        usadas = set()
        registro_usadas = []
        insertadas = 0
        faltantes = []

        sheet_lookup = {s.strip(): s for s in wb.sheetnames}
        for clave, (nombre_hoja, rango, patrones, idx_corr) in MAPA_FOTOS.items():
            real_sheet_name = sheet_lookup.get(nombre_hoja.strip())
            if not real_sheet_name:
                continue

            foto_encontrada = seleccionar_foto_de_carpetas(carpetas, patrones, idx_corr, usadas)
            if not foto_encontrada:
                faltantes.append(clave)
                continue

            ws = wb[real_sheet_name]
            max_w, max_h, celda_ancla = medir_rango_en_pixeles(ws, rango)
            img_lista = preparar_imagen_ajustada(foto_encontrada, max_w, max_h, dir_proc, clave)

            xl_img = XLImage(str(img_lista))
            ws.add_image(xl_img, celda_ancla)
            insertadas += 1

            # Copiar fotografía original usada a la carpeta de fotos usadas del informe
            nombre_copia = f"{clave}__{foto_encontrada.name}"
            ruta_copia = dir_usadas / nombre_copia
            shutil.copy2(foto_encontrada, ruta_copia)

            registro_usadas.append({
                "cuadro_excel": clave,
                "hoja": nombre_hoja.strip(),
                "celda": celda_ancla,
                "carpeta_origen": foto_encontrada.parent.name,
                "archivo_original": foto_encontrada.name,
                "archivo_copiado": nombre_copia,
            })
            print(f"      [OK] {clave:25s} -> {nombre_hoja} ({celda_ancla}) <- {foto_encontrada.parent.name}/{foto_encontrada.name}")

        # Guardar manifiesto JSON dentro de la carpeta de fotos usadas
        with open(dir_usadas / "manifiesto_fotos_usadas.json", "w", encoding="utf-8") as f_json:
            json.dump({
                "site": nombre_site or sufijo_site,
                "archivo_excel": salida.name,
                "total_fotos_usadas": insertadas,
                "detalle": registro_usadas
            }, f_json, indent=2, ensure_ascii=False)

        print(f"[4/4] Guardando reporte Excel en: {salida}")
        wb.save(salida)

        print("\n================ RESUMEN ================")
        print(f"Sitio detectado          : {nombre_site or 'No detectado'}")
        print(f"Cuadros fotográficos     : {insertadas} / {len(MAPA_FOTOS)}")
        print(f"Carpeta fotos usadas     : {dir_usadas} ({insertadas} fotos copiadas)")
        print(f"Fotos totales en el ZIP  : {len(todas_fotos)} (Sin usar: {len(todas_fotos) - len(usadas)})")
        if faltantes:
            print(f"Cuadros sin foto en ZIP  : {', '.join(faltantes)}")
        return str(salida), str(dir_usadas)


def empaquetar_y_generar_excel(ruta_plantilla: str, carpeta_fotos: str, ruta_zip_salida: str = None, ruta_excel_salida: str = None):
    """
    Flujo completo en 1 paso:
    Comprime la carpeta de fotos del sitio en un archivo .zip, genera inmediatamente
    el archivo Excel F08/F09/F10/F12 lleno con todas las fotos y crea la carpeta
    con copia de todas las fotos usadas en el informe.
    """
    carpeta = Path(carpeta_fotos).resolve()
    if ruta_zip_salida is None:
        ruta_zip_salida = str(carpeta.parent / f"{carpeta.name}.zip")
    zip_generado = comprimir_carpeta_a_zip(str(carpeta), ruta_zip_salida)
    excel_generado, dir_usadas = generar_reporte_excel(ruta_plantilla, zip_generado, ruta_excel_salida)
    return zip_generado, excel_generado, dir_usadas


if __name__ == "__main__":
    import argparse

    if len(sys.argv) >= 2 and any(arg in sys.argv[1:] for arg in ("--zip", "--plantilla", "--carpeta", "--salida", "-h", "--help")):
        parser = argparse.ArgumentParser(description="Automatización de Reporte Fotográfico (F08M, F09M, F10M, F12M)")
        parser.add_argument("--plantilla", required=True, help="Ruta a la plantilla Excel (.xls o .xlsx)")
        parser.add_argument("--zip", help="Ruta al archivo ZIP con las fotos de campo")
        parser.add_argument("--carpeta", help="Ruta a la carpeta de fotos sin comprimir")
        parser.add_argument("--salida", help="Ruta de salida para el archivo .xlsx generado")
        args = parser.parse_args()

        if args.carpeta:
            empaquetar_y_generar_excel(args.plantilla, args.carpeta, args.zip, args.salida)
        elif args.zip:
            generar_reporte_excel(args.plantilla, args.zip, args.salida)
        else:
            parser.error("Debes especificar --zip o --carpeta.")
    elif len(sys.argv) >= 4 and sys.argv[1] == "--comprimir":
        plantilla_arg = sys.argv[2]
        carpeta_arg = sys.argv[3]
        zip_arg = sys.argv[4] if len(sys.argv) >= 5 else None
        xlsx_arg = sys.argv[5] if len(sys.argv) >= 6 else None
        empaquetar_y_generar_excel(plantilla_arg, carpeta_arg, zip_arg, xlsx_arg)
    elif len(sys.argv) >= 3:
        plantilla_arg = sys.argv[1]
        entrada_arg = sys.argv[2]
        salida_arg = sys.argv[3] if len(sys.argv) >= 4 else None
        if os.path.isdir(entrada_arg):
            empaquetar_y_generar_excel(plantilla_arg, entrada_arg, None, salida_arg)
        else:
            generar_reporte_excel(plantilla_arg, entrada_arg, salida_arg)
    else:
        print("Uso:")
        print("  1) Con opciones        : python llenar_reporte_fotografico.py --zip <archivo.zip> --plantilla <plantilla.xls> [--salida salida.xlsx]")
        print("  2) Posicional          : python llenar_reporte_fotografico.py <plantilla.xls> <archivo.zip> [salida.xlsx]")
        print("  3) Comprimir + Excel   : python llenar_reporte_fotografico.py --comprimir <plantilla.xls> <carpeta_fotos> [salida.zip] [salida.xlsx]")
