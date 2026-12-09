"""
Arma las páginas del sitio del Colegio Santa Margarita de Escocia.

Uso (desde esta carpeta):
    python construir.py

- La plantilla común (encabezado, menú y pie de página) está en _fuente/base.html.
- El contenido de cada página está en _fuente/paginas/<archivo>.html.
  Cada archivo empieza con un bloque de datos entre <!-- y -->:

      titulo: Conócenos
      descripcion: Texto para Google (1 o 2 frases).
      menu: conocenos            (conocenos | basica | comunidad | documentos | contacto | matricula)
      aviso: si                  (muestra la barra de Admisión 2027)
      migas: Inicio=index.html > Conócenos
      h1: Conócenos
      bajada: Historia, identidad institucional, equipo e infraestructura.
      foto: assets/img/comunidad-escolar.jpg   (foto de fondo del encabezado; opcional)
      acciones: Descargar ficha=https://…/ficha.pdf > Ver mi fecha=#calendario
                                 (botones bajo la bajada; el primero va dorado; opcional)
      buscar: no                 (no incluir esta página en el buscador)

- El resultado son archivos .html normales en esta carpeta. No editar esos
  archivos a mano: los cambios se pierden la próxima vez que se construye.
- También genera assets/js/indice-busqueda.js para el buscador del sitio.
"""

import hashlib
import html
import io
import json
import os
import re

RAIZ = os.path.dirname(os.path.abspath(__file__))
FUENTE = os.path.join(RAIZ, "_fuente")
PAGINAS = os.path.join(FUENTE, "paginas")
NOMBRE = "Colegio Santa Margarita de Escocia"
MENUS = ["conocenos", "basica", "comunidad", "documentos", "contacto", "matricula"]

# Carpeta donde queda publicado el sitio. La usa la página 404 para encontrar
# sus estilos e imágenes desde cualquier dirección.
#   GitHub Pages (usuario.github.io/colegio-sme/) -> "/colegio-sme/"
#   Dominio propio (www.colegiosme.cl/)          -> "/"
RUTA_PUBLICA = "/colegio-sme/"

# Formulario de Contacto (Web3Forms). Reemplazar por la clave de acceso que
# entrega web3forms.com al registrar el correo del colegio; luego correr construir.py.
# Mientras diga WEB3FORMS_ACCESS_KEY, el formulario no envía y muestra el aviso de error.
WEB3FORMS_ACCESS_KEY = "WEB3FORMS_ACCESS_KEY"

AVISO = """    <div class="announcement" id="announcement">
      <span class="announcement__spacer" aria-hidden="true"></span>
      <a class="announcement__link" href="matricula-2027.html">
        <span>Admisión <span class="num">2027</span> abierta · Revisa fechas y Requisitos</span>
        <img class="announcement__arrow" src="assets/img/link-indicator.svg" width="48" height="7" alt="">
      </a>
      <button class="announcement__close" type="button" id="announcement-close" aria-label="Cerrar aviso de admisión">X</button>
    </div>
"""


def leer(ruta):
    with io.open(ruta, encoding="utf-8") as f:
        return f.read()


def escribir(ruta, texto):
    with io.open(ruta, "w", encoding="utf-8", newline="\n") as f:
        f.write(texto)


def separar(texto):
    """Devuelve (datos, contenido) a partir del bloque <!-- ... --> inicial."""
    m = re.match(r"\s*<!--(.*?)-->\s*\n?", texto, re.S)
    if not m:
        raise ValueError("Falta el bloque de datos <!-- ... --> al inicio")
    datos = {}
    for linea in m.group(1).splitlines():
        if ":" in linea:
            clave, valor = linea.split(":", 1)
            datos[clave.strip()] = valor.strip()
    return datos, texto[m.end():]


def cifras(texto):
    """Las cifras van en la fuente sin cero tachado (clase .num)."""
    return re.sub(r"\d[\d.:°]*", lambda m: f'<span class="num">{m.group(0)}</span>', texto)


def migas(texto):
    if not texto:
        return ""
    items = []
    for parte in [p.strip() for p in texto.split(">")]:
        if "=" in parte:
            nombre, href = parte.split("=", 1)
            items.append(f'<li><a href="{href.strip()}"><span>{cifras(html.escape(nombre.strip()))}</span></a></li>')
        else:
            items.append(f'<li aria-current="page"><span>{cifras(html.escape(parte))}</span></li>')
    filas = "\n            ".join(items)
    return (
        '        <nav class="breadcrumb" aria-label="Ruta de navegación">\n'
        "          <ol>\n"
        f"            {filas}\n"
        "          </ol>\n"
        "        </nav>\n"
    )


FOTO_ENCABEZADO = "assets/img/hero-fachada.jpg"


def botones(texto):
    """Botones del encabezado: «Texto=enlace > Texto=enlace». El primero es el principal."""
    if not texto:
        return ""
    items = []
    for n, parte in enumerate(p.strip() for p in texto.split(" > ")):
        nombre, href = [x.strip() for x in parte.split("=", 1)]
        clase = "btn btn--gold" if n == 0 else "btn btn--ghost"
        externo = href.startswith("http")
        extra = ' target="_blank" rel="noopener"' if externo else ""
        aviso = ('<span class="sr-only"> (PDF, se abre en otra pestaña)</span>' if href.lower().endswith(".pdf")
                 else '<span class="sr-only"> (se abre en otra pestaña)</span>') if externo else ""
        items.append(f'<a class="{clase}" href="{href}"{extra}>{html.escape(nombre)}{aviso}</a>')
    return ('        <div class="hero__actions page-header__actions">\n          '
            + "\n          ".join(items) + "\n        </div>\n")


def encabezado(h1, bajada, rutas, foto, acciones=""):
    """Encabezado de las páginas internas: foto de fondo, ruta de navegación, título y botones."""
    if not h1:
        return ""
    return (
        '    <section class="page-header">\n'
        f'      <div class="page-header__bg" style="background-image: url(\'{foto or FOTO_ENCABEZADO}\')" aria-hidden="true"></div>\n'
        '      <div class="page-header__inner">\n'
        f"{rutas}"
        f'        <h1 class="page-header__title">{h1}</h1>\n'
        f'        <p class="page-header__lead">{bajada}</p>\n'
        f"{botones(acciones)}"
        "      </div>\n"
        "    </section>\n"
    )


def texto_plano(contenido):
    sin_scripts = re.sub(r"<(script|style)\b.*?</\1>", " ", contenido, flags=re.S)
    sin_comentarios = re.sub(r"<!--.*?-->", " ", sin_scripts, flags=re.S)
    plano = html.unescape(re.sub(r"<[^>]+>", " ", sin_comentarios))
    return re.sub(r"\s+", " ", plano).strip()


# ---------- Noticias de educación (_fuente/noticias.json) ----------
# Cada noticia: titulo, resumen, categoria, anio, fuente, enlace, imagen (puede ir
# vacía) e icono (seguridad | tecnologia | colegio | superior | matricula | calendario).
# La foto se muestra enlazada desde el medio, con su nombre y un enlace a la nota.
# En el Inicio se ven de a 3 y rotan; en noticias.html se ven todas.
ICONOS_NOTICIA = {
    "seguridad": '<path d="M12 3c2.5 3 5 5.2 5 9a5 5 0 0 1-10 0c0-2.2 1-3.6 2.2-5 .2 1.8 1 3 2.3 3.4C11 8.6 11.3 5.6 12 3Z"/>',
    "tecnologia": '<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/><path d="M9 9.5h2m2 0h2M9 12.5h6"/>',
    "colegio": '<path d="M3 10 12 4l9 6"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
    "superior": '<path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z"/><path d="M7 11.5V16c0 1.1 2.2 2.5 5 2.5s5-1.4 5-2.5v-4.5"/>',
    "matricula": '<path d="M4 19V9M10 19V5M16 19v-7M20 19H3"/>',
    "calendario": '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17.5h2"/>',
}
NOTICIAS = os.path.join(FUENTE, "noticias.json")


def tarjetas_noticias(visibles=None):
    """Tarjetas de noticias. Con «visibles», las demás quedan ocultas hasta que rotan."""
    if not os.path.exists(NOTICIAS):
        return ""
    with io.open(NOTICIAS, encoding="utf-8") as f:
        noticias = json.load(f)
    filas = []
    for n, item in enumerate(noticias):
        e = {k: html.escape(str(v), quote=True) for k, v in item.items()}
        oculta = ' hidden' if visibles is not None and n >= visibles else ""
        icono = ICONOS_NOTICIA.get(item.get("icono", ""), ICONOS_NOTICIA["colegio"])
        arte = (f'<span class="news-card__art" aria-hidden="true"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" '
                f'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{icono}</svg></span>')
        foto = (f'<img class="news-card__img" src="{e["imagen"]}" width="640" height="360" alt="" loading="lazy" '
                f'referrerpolicy="no-referrer" data-news-img>') if item.get("imagen") else ""
        filas.append(
            f'          <a class="news-card news-card--ext" href="{e["enlace"]}" target="_blank" rel="noopener" '
            f'data-anio="{e["anio"]}" data-categoria="{e["categoria"]}"{oculta}>\n'
            f'            <span class="news-card__media">{arte}{foto}</span>\n'
            f'            <span class="news-card__date">{e["categoria"]} · {e["fuente"]}</span>\n'
            f'            <span class="news-card__title">{e["titulo"]}<span class="sr-only"> (se abre en otra pestaña)</span></span>\n'
            f'            <span class="news-card__summary">{e["resumen"]}</span>\n'
            f'          </a>'
        )
    return "\n".join(filas)


INDICE = os.path.join(RAIZ, "assets", "js", "indice-busqueda.js")
# Archivos que llevan una huella (?v=...) para que el navegador baje la versión
# nueva apenas cambian, en vez de usar una copia vieja guardada en caché.
CON_HUELLA = ["assets/css/styles.css", "assets/css/diseno.css", "assets/js/main.js", "assets/js/indice-busqueda.js"]


def huella(ruta_relativa):
    with open(os.path.join(RAIZ, ruta_relativa), "rb") as f:
        return hashlib.md5(f.read()).hexdigest()[:8]


def construir():
    base = leer(os.path.join(FUENTE, "base.html"))
    paginas = []
    indice = []
    hechas = []

    # 1) Leer todas las páginas y armar el índice del buscador
    for archivo in sorted(os.listdir(PAGINAS)):
        if not archivo.endswith(".html"):
            continue
        datos, contenido = separar(leer(os.path.join(PAGINAS, archivo)))
        contenido = contenido.replace("{{noticias:inicio}}", tarjetas_noticias(visibles=3))
        contenido = contenido.replace("{{noticias:todas}}", tarjetas_noticias())
        paginas.append((archivo, datos, contenido))
        if datos.get("buscar") != "no":
            plano = texto_plano(datos.get("h1", "") + " " + datos.get("bajada", "") + " " + contenido)
            indice.append({
                "titulo": datos.get("titulo", NOMBRE),
                "url": archivo,
                "descripcion": datos.get("descripcion", ""),
                "texto": plano,
            })

    escribir(
        INDICE,
        "/* Generado por construir.py: no editar a mano. */\n"
        "window.SME_INDICE = " + json.dumps(indice, ensure_ascii=False, indent=1) + ";\n",
    )
    huellas = {ruta: huella(ruta) for ruta in CON_HUELLA}

    # 2) Escribir cada página con la plantilla común
    for archivo, datos, contenido in paginas:
        titulo = datos.get("titulo", NOMBRE)
        es_inicio = archivo == "index.html"
        titulo_completo = f"{NOMBRE} · Ñuñoa" if es_inicio else f"{titulo} · {NOMBRE}"

        pagina = base
        reemplazos = {
            "{{titulo_completo}}": html.escape(titulo_completo, quote=False),
            "{{descripcion}}": html.escape(datos.get("descripcion", ""), quote=True),
            "{{base}}": f'  <base href="{RUTA_PUBLICA}">\n' if datos.get("base") == "raiz" else "",
            "{{robots}}": '  <meta name="robots" content="noindex">\n' if datos.get("buscar") == "no" else "",
            "{{aviso}}": AVISO if datos.get("aviso") == "si" else "",
            "{{migas}}": "",
            "{{encabezado_pagina}}": encabezado(datos.get("h1", ""), datos.get("bajada", ""),
                                                migas(datos.get("migas", "")), datos.get("foto", ""),
                                                datos.get("acciones", "")),
            "{{clase_body}}": "is-home" if es_inicio else "is-inner",
            "{{contenido}}": contenido.rstrip("\n").replace("{{web3forms_key}}", WEB3FORMS_ACCESS_KEY),
            "{{scripts}}": '  <script src="assets/js/indice-busqueda.js" defer></script>\n'
            if datos.get("indice") == "si" else "",
        }
        for clave, valor in reemplazos.items():
            pagina = pagina.replace(clave, valor)
        for menu in MENUS:
            pagina = pagina.replace("{{actual:" + menu + "}}", " is-current" if datos.get("menu") == menu else "")

        sobrantes = re.findall(r"\{\{[^}]+\}\}", pagina)
        if sobrantes:
            raise ValueError(f"{archivo}: marcadores sin reemplazar {sobrantes}")

        for ruta, h in huellas.items():
            pagina = pagina.replace(f'"{ruta}"', f'"{ruta}?v={h}"')

        escribir(os.path.join(RAIZ, archivo), pagina)
        hechas.append(archivo)

    print(f"Listo: {len(hechas)} páginas")
    for nombre in hechas:
        print("  -", nombre)


if __name__ == "__main__":
    construir()
