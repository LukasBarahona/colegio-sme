# Colegio Santa Margarita de Escocia — sitio web

Versión programada del prototipo de Figma **Colegio_SME** (página «03 — Prototipo»), con sus 18 pantallas.
Hecha en HTML, CSS y JavaScript simples: no hay que instalar nada.

- Figma: `https://www.figma.com/design/zu6w3bJSkXpZvYi1t4PUOJ/Colegio_SME`

## Publicación

- Sitio en línea: https://lukasbarahona.github.io/colegio-sme/
- Repositorio: https://github.com/LukasBarahona/colegio-sme (público, publicado con GitHub Pages desde la rama `main`)

Para publicar cambios, desde esta carpeta:

```
python construir.py
git add -A
git commit -m "Describe el cambio"
git push
```

GitHub Pages actualiza el sitio en uno o dos minutos. Si el sitio se cambia a un dominio propio (por ejemplo www.colegiosme.cl), cambia `RUTA_PUBLICA` en `construir.py` a `"/"` y vuelve a construir.

## Cómo verlo en tu computador

Desde esta carpeta:

```
python -m http.server 8790
```

Después abre `http://localhost:8790`.

## Cómo editar

**No edites los `.html` de esta carpeta**: se generan solos. Edita los archivos de `_fuente/` y después corre:

```
python construir.py
```

| Quiero cambiar… | Archivo |
|---|---|
| Menú, encabezado, Documentos ▾ o pie de página (todas las páginas) | `_fuente/base.html` |
| El contenido de una página | `_fuente/paginas/<página>.html` |
| Título, descripción para Google, ruta de navegación o encabezado azul | El bloque `<!-- ... -->` al inicio de cada archivo de `_fuente/paginas/` |
| Colores, tipografías y medidas (base tomada de Figma) | `assets/css/styles.css` |
| Rediseño: encabezado azul, portada a pantalla completa, collage, animaciones | `assets/css/diseno.css` (va después y manda) |
| Foto de fondo de los encabezados de página | `FOTO_ENCABEZADO` en `construir.py` |
| Menús, pestañas, buscador de Documentos, collage, formulario | `assets/js/main.js` |

Al construir, `styles.css` + `diseno.css` se juntan y comprimen en `assets/css/sitio.css`, que es el único CSS que cargan las páginas. No editar `sitio.css` a mano.

## Páginas

| Figma | Archivo | Funciones |
|---|---|---|
| P01 Inicio | index.html | Portada, accesos, noticias que rotan de a 3 y pizarra de avisos |
| P02 Conócenos | (eliminada: Historia) | — |
| P03 Nuestro Proyecto | (eliminada; nuestro-proyecto.html redirige a Misión y visión) | — |
| P04 Básica y Media | basica-y-media.html | Pestañas Básica / Media. Lista plegable: se toca el curso y aparecen Horario y Útiles escolares. Electivas 2027 en lista fija |
| P05 Admisión | (eliminada; admision.html redirige a Matrícula) | — |
| P06 Comunidad | comunidad.html | Banda azul: Noticias de educación (rotan de a 3) y collage de 6 fotos que se amplían al tocarlas |
| P07–P10 Noticias, Detalle, Calendario, Información útil | (eliminadas el 09-12-2026) | — |
| P11 Documentos | documentos.html | Buscador por texto + categorías (Matrícula 2027, Reglamentos 2026, Protocolos, Planes y programas) |
| P12 Contacto | contacto.html | Formulario Web3Forms (envío sin salir de la página), datos y mapa |
| P13 y P15 Búsqueda / Sin resultados | (eliminadas el 09-12-2026) | — |
| P14 Página no encontrada | 404.html | Se muestra sola en Firebase, Netlify o Cloudflare Pages |
| P16 Misión y visión | mision-y-vision.html | — |
| P17 Matrícula 2027 | matricula-2027.html | Rediseñada el 08-12-2026 (ver abajo) |
| (nueva) Política de privacidad | politica-de-privacidad.html | Texto legal; enlazada desde el pie y el formulario de Contacto |
| P18 Estudiantes · Reglamentos y Becas | (eliminada el 09-12-2026) | — |
| Estados del encabezado | todas | Desplegable Documentos y menú del teléfono |

## Contenido pendiente (viene así desde Figma)

- [PENDIENTE] Textos marcados como `[CONTENIDO POR VALIDAR]`, `[TÍTULO POR VALIDAR]`, `[FECHA POR CONFIRMAR]`, `[DATO POR VALIDAR]`, `[EVENTO POR VALIDAR]`, `[ACTIVIDAD POR VALIDAR]`, `[DOCUMENTO VIGENTE PENDIENTE]`, `[FECHAS POR CONFIRMAR]` y `[DIRECCIÓN, HORARIO, TELÉFONO Y CORREO POR VALIDAR]`. Figma indica que no se publiquen así.
- [PENDIENTE] Algunas frases de Figma parecen notas internas y no textos para el público. Hay que decidir si se borran: «Usar solo cifras institucionales validadas», «Diagrama editable para explicar el proceso institucional», «Los campos incluyen estados de error y éxito en el sistema» y «Vacantes, becas, matrícula y requisitos deben validarse antes de publicar».
- [PENDIENTE] Faltan los enlaces de todos los PDF, salvo los horarios: útiles, electivos, ficha de matrícula, reglamentos, becas y documentos. Mientras tanto se ven, pero no se pueden abrir, y al pasar el mouse dicen «por confirmar».
- [PENDIENTE] El acceso «Docentes» y las páginas «Privacidad» y «Accesibilidad» no tienen destino.
- [PENDIENTE] Las noticias usan la foto de la fachada como imagen de relleno.
- [PENDIENTE] Las fotos de Misión y visión (522×573 px) y de la galería (cerca de 900 px de ancho) vienen de Figma en baja resolución. Conviene pedir los originales.
- [PENDIENTE] El mapa del Inicio es un enlace a Google Maps.

## Rediseño visual (24-11-2026)

Pedido por Lukas después de la primera versión fiel a Figma:

- **Encabezado:** azul del colegio y translúcido (se ve el fondo detrás), más bajo (76 px; 64 px al bajar). Se vuelve más sólido al pasar la portada. En tablet y teléfono es azul sólido, sin vidrio.
- **Portada:** a pantalla completa, con botones «Admisión 2027» y «Conoce el colegio». En computador queda quieta y las secciones suben sobre ella.
- **Páginas internas:** encabezado con foto de fondo, con la ruta de navegación y el título encima.
- **Collage en el Inicio:** reemplaza la foto suelta de la comunidad; las fotos se descubren en cascada.
- **Animaciones:** títulos, tarjetas y bloques aparecen al llegar a la vista, una sola vez, y luego quedan quietos. Las barras de cifras crecen, «+250» cuenta hacia arriba y los conectores del diagrama se dibujan. Nada se anima si la persona pidió reducir el movimiento.
- **Estética:** todos los botones en forma de píldora, títulos con acento dorado, fondos alternos blanco y gris azulado, paneles azules con degradado y tarjetas con sombra suave.
- **Pantalla completa en el Inicio (computador):** cada sección cabe completa bajo el encabezado; los espacios y las fotos se ajustan al alto de la pantalla. El collage mide justo lo que queda bajo el encabezado. Se comprobó en 1280×720, 1366×657, 1536×683 y 1912×843.
- **Rendimiento:** las animaciones solo mueven opacidad y posición (`transform`), que la tarjeta gráfica resuelve sin repintar. El encabezado no cambia de alto al bajar, el desenfoque es liviano y se apaga pasada la portada, y el scroll no mide la página en cada movimiento.
- [PROPUESTA] Los textos nuevos del collage («Vida escolar» y «Una comunidad que se construye cada día») y el rótulo sobre el título de la portada no están en Figma: hay que validarlos con el colegio.

## Portada nueva (08-12-2026)

- **Fotos:** `assets/img/hero-fachada.webp` (horizontal, computador) y `assets/img/hero-fachada-vertical.webp` (teléfono y tablet en vertical), editadas por Lukas. Las versiones sin comprimir quedan en `originales/`, que no se sube a GitHub.
- **Textos:** «Educación integral, cercana y con propósito» y «Enseñanza Básica y Media · Formación científico-humanista · Programa de Integración Escolar (PIE)» (antes decía «Integración de estudiantes con NEE»; corregido el 09-12-2026 a pedido de la coordinadora PIE).
- **Botón principal:** «Matrícula 2027», que lleva a `matricula-2027.html`.
- **Alto (actualizado 08-12):** la portada ocupa la pantalla completa, con el texto centrado en alto y sin pasar del 40 % del ancho (la zona oscura de la foto). La foto queda anclada a la izquierda para no recortar esa zona.
- **Teléfono y tablet vertical:** la portada llega hasta detrás de la barra de Chrome o Safari (`100lvh`), y su borde inferior se difumina a azul marino. Además, `theme-color` pinta la barra del navegador en azul marino donde el navegador lo permite (por ejemplo, Chrome en Android). [PENDIENTE] Confirmar en el iPhone de Lukas cómo se ve la barra de Safari.
- **Encabezado sobre la foto:** más cubierto (62 %) para que el menú se lea también sobre el cielo claro.
- La franja de 4 accesos se probó y se quitó a pedido de Lukas.
- Se quitó el ícono del mouse (indicador de scroll).
- **Caché:** `construir.py` agrega una huella (`?v=…`) a los enlaces de CSS y JS, así el navegador descarga la versión nueva apenas cambian.

## Accesos rápidos del Inicio (08-12-2026)

- Reemplazan las 2 tarjetas de Figma por 5 módulos que, en computador, llenan una pantalla bajo el encabezado: **Matrícula** (destacada, en azul), **Horarios**, **Calendario escolar**, **Documentos** y **Contacto**. Cada módulo lleva solo el ícono y el título, centrados (Lukas quitó las descripciones, los enlaces «Ver…» y el brillo dorado).
- La foto de la portada es un poco más larga que la pantalla (40 px en computador y 72 px en teléfono), para que nunca asome la sección blanca de abajo.

## Pizarra de información del mes (08-12-2026)

- «Información importante del mes» es una pizarra azul marino con marco de madera, presentada por un niño con el uniforme del colegio (`assets/img/nino-pizarra.webp`, recortado de la ilustración de Lukas; el original está en `originales/`). En computador ocupa una pantalla. En teléfono, el niño va al lado de la pizarra.
- En la pizarra dice «Información del mes», sin nombrar el mes.
- **Avisos:** cada aviso es una tarjeta que se abre al tocarla. Para agregar uno, copiar el modelo que está comentado en `_fuente/paginas/index.html`, dentro de `.board__cards`, y construir.
- **Sin avisos:** se muestra «¡Pizarra despejada!» con una estrella dibujada en tiza. [PROPUESTA] Texto por validar.

## Noticias de educación (08-12-2026)

- Son noticias de otras fuentes que afectan a la educación. Se editan en `_fuente/noticias.json` (título, resumen, categoría, año, medio, enlace, foto e ícono) y se construye.
- **Inicio:** muestra 3 y rotan solas cada 9 segundos, solo cuando la sección está a la vista y sin el mouse encima. También se puede cambiar de grupo con las rayitas de arriba a la derecha.
- **Comunidad:** muestra las mismas noticias, también de a 3.
- **Fotos:** se muestran enlazadas desde el medio (no se copian al sitio), con su nombre y un enlace a la nota original. Si una foto deja de cargar, aparece una ilustración en azul con un ícono. [PENDIENTE] Para uso definitivo, conviene confirmar con cada medio o usar fotos propias.
- Los resúmenes son propios, basados en las notas que entregó Lukas.

## Otros cambios (08-12-2026)

- Galería de Comunidad: en computador ocupa una pantalla.
- Admisión: se quitó «Proceso de admisión» (el colegio no hace ese proceso por ahora).
- Inicio en computador: Accesos rápidos, Información del mes, Noticias de educación y Vida escolar ocupan cada una una pantalla completa, de borde a borde (márgenes de `--home-gutter`).
- Inicio: se quitaron las secciones «Admisión 2027» y «Colegio en datos».
- Inicio más minimalista (desde la pizarra hasta Contacto): todo sobre fondo blanco continuo, mismo encabezado (línea dorada + título, sin bajadas), mismas tarjetas (radio `--card-r` 24 px, sin borde, sombra suave). «Vida escolar» pasó de fondo azul a blanco.
- Banda azul (clase `section--blue`): Noticias, Vida escolar y Documentos comparten un degradado continuo de azul medio (#1b2759) a azul profundo, con tarjetas azul translúcido y acentos dorados. La pizarra (arriba) y Contacto (abajo) quedan en blanco.
- Pie de página (en `_fuente/base.html`, todas las páginas): grilla de 4 columnas (marca + contacto | Institución | Comunidad | Ayuda), filas con ícono para dirección (Google Maps), teléfono y correo, «Matrícula» en Ayuda y línea fina antes del ©. Se quitaron «Privacidad» y «Accesibilidad» porque esas páginas no existen. El año lo pone main.js solo.
- Pizarra vacía: lleva el isologo del colegio en color tiza (`assets/img/isologo-tiza.webp`, hecho desde `logo-sme.webp`: lo blanco queda en tiza y el azul transparente).
- Encabezado: CONÓCENOS ya no despliega un menú; lleva directo a Misión y visión (igual en el menú del teléfono, el pie y el botón «Conoce el colegio»). La página de Historia (`conocenos.html`) se eliminó.
- Misión y visión: sin encabezado de foto. A la izquierda, la foto de dos estudiantes (`assets/img/mision-vision.webp`; original en `originales/`) como tarjeta 3D fija: inclinada, con placa azul y marco dorado detrás, sin movimiento con el scroll ni con el mouse. El isologo blanco va translúcido sobre la foto, abajo a la derecha. A la derecha, Misión y Visión en tarjetas azules con texto justificado que suben al bajar. En teléfono la foto queda fija arriba y las tarjetas pasan por encima.
- En páginas sin foto de portada el encabezado es sólido desde el inicio.
- Pizarra: sin el rótulo «Información del mes», solo la estrella (sin destellos), marco azul fino con filo dorado y sin bandeja de tizas.
- Noticias: la tarjeta muestra «Categoría · Medio», título y resumen de 2 líneas (se quitó «Leer en…»).
- Contacto y ubicación: filas con ícono (teléfono, correo, horario), botón «Contáctanos» dentro de la tarjeta y mapa de Google embebido. [PENDIENTE] Horario de secretaría: colegiosme.cl no lo publica (solo el de matrícula), quedó «[POR VALIDAR]». Sin WhatsApp porque el colegio no publica uno.
- Documentos destacados del Inicio (09-12-2026): los 3 PDF de Matrícula 2027 en colegiosme.cl + «Ver todos los documentos →». Se editan en `_fuente/paginas/index.html`. La carpeta `assets/docs/` se eliminó (sus PDF ya no se enlazaban).
- Encabezado (08-12-2026): al bajar queda azul marino semitransparente con desenfoque de 12 px y sombra suave. Menú: Conócenos, Básica y Media y Comunidad (se quitaron «Nuestro proyecto» y «Admisión»; sus páginas se borraron y las direcciones antiguas redirigen). Sin lupa. Botón dorado «Matrícula 2027» → `matricula-2027.html`, con anillo claro cuando es la página actual. En el teléfono: ícono de teléfono (`tel:+56225382564`) y panel lateral que entra desde la derecha.
- Documentos ▾ (antes «Accesos», 09-12-2026): Proyecto Educativo (PEI) 2026, Reglamento interno 2026 y Manual de convivencia 2026 (PDF en otra pestaña), Protocolos (documentos.html#protocolos) y «Ver todos los documentos →».
- Matrícula 2027 (08-12-2026): página `matricula-2027.html` con datos de colegiosme.cl y de la Ficha de Inscripción y Contrato 2027 (verificados el 08-12-2026). `matricula-2026.html` y `admision.html` redirigen a ella. Contiene: botones en el encabezado (ficha en PDF y «Ver mi fecha»), barra de secciones fija bajo el encabezado, pasos, 3 descargas en PDF, calendario por curso, valores 2027 en dos tarjetas, «Qué llevar» y datos para transferencia con botones de copiar (el RUT se copia sin puntos: `65154806-3`).
  - [POR VALIDAR] Si los estudiantes nuevos deben llevar certificado de nacimiento, informe de notas e informe de personalidad (la ficha los lista como entregados, pero no dice que sean obligatorios).
  - [POR VALIDAR] Que el comprobante de transferencia deba indicar nombre y curso del estudiante (marcado en un comentario del HTML).
  - 08-12-2026, pedido de Lukas: textos de «Cómo completar el proceso» y «Valores 2027» justificados en computador (a la izquierda en teléfono); sin plazo de becas en la tarjeta; sin buscador de curso ni la nota «Consultas» bajo el calendario.
  - 09-12-2026, pedido de Lukas: esos dos textos también justificados en teléfono; sin «Consultas» ni teléfono en el bloque de pago; barra de secciones fija en teléfono (los 5 enlaces a la vista, sin deslizar); calendario como tabla también en teléfono; calendario y valores compactados para que, al saltar a ellos, el título y todo el contenido entren en 1536×683.
  - 09-12-2026 (2.ª vuelta), pedido de Lukas: vuelve «Consultas: +56 22 538 2564» al bloque de pago; Pago por transferencia compactado para entrar en 1536×683; la etiqueta [POR VALIDAR] ya no se muestra en «Qué llevar» (queda solo como comentario en `_fuente`; los documentos de estudiantes nuevos siguen sin confirmar con el colegio).
  - colegiosme.cl nombra a quién atiende cada columna del calendario; en el sitio solo dice «Atención en paralelo en secretaría».
- Cifras: Atkinson Hyperlegible dibuja el cero con barra. Las cifras van con la clase `.num` (fuente sans del sistema, dígitos de ancho fijo); dentro de títulos en Merriweather conservan la fuente del título. `construir.py` aplica `.num` solo a las cifras de la ruta de navegación.
- Textos: sin guiones de corte en todo el sitio. Misión y Visión: justificados en computador, alineados a la izquierda en teléfono.

## Decisiones de la programación

- **Formulario de contacto:** no hay servidor. Al enviar, revisa los campos y abre el programa de correo de la persona con el mensaje listo para info@colegiosme.cl. [PROPUESTA] Más adelante se puede conectar a un servicio de formularios o a Firebase.
- **Rutas de navegación:** Figma dice «Inicio › Sección › …». Se usaron rutas reales, por ejemplo «Inicio › Admisión › Matrícula 2026».
- **Menú completo:** se muestra desde 1101 px de ancho (Conócenos, Básica y Media, Comunidad, Documentos ▾, Contacto, botón «Matrícula 2027» e ícono de teléfono; entre 1101 y 1320 px se achican las separaciones, no la letra). Bajo eso: botón «Matrícula 2027», ícono de teléfono y menú de hamburguesa con panel lateral.
- [INFERENCIA] Figma no define los efectos al pasar el mouse, la portada en tablet ni los colores de error y éxito del formulario. Se eligieron valores sobrios, coherentes con el diseño.
- [INFERENCIA] En Misión y visión, el bloque se alineó a 80 px del borde, como las demás secciones. En Figma estaba a 30 px.
- El campo «Mensaje» es un recuadro de varias líneas. En Figma es de una línea.

## Encabezado, Documentos y Contacto (09-12-2026)

- Menú (computador y teléfono, mismo orden): Conócenos · Básica y Media · Comunidad · Documentos ▾ · Contacto · Matrícula 2027 · teléfono. «Información Útil» salió del menú del teléfono y, desde la tercera ronda, también del pie de página.
- Documentos: sin placeholders ni filtro por año. Protocolos y Planes y programas no llevan año porque no venía en los datos. Horarios y útiles no se duplican: tarjeta-enlace a Básica y Media.
- Contacto: formulario con Web3Forms. **La clave está en `construir.py`, constante `WEB3FORMS_ACCESS_KEY`**: reemplazar el texto por la clave real y correr `python construir.py`. Mientras no se cambie, el formulario muestra «No pudimos enviarlo. Escríbenos a info@colegiosme.cl» sin intentar el envío. Sin horario de atención (no está publicado).
- Inicio: «Contacto y ubicación» queda resumido (dirección, teléfono, correo y botón «Ir a Contacto →»).
- Matrícula: «Qué llevar» justificado; en el calendario los números de los días quedan en una misma columna.

## Comunidad, Básica y Media, Contacto y menú (09-12-2026)

- Aviso «Admisión abierta 2027» quitado del Inicio (el código del aviso se eliminó en la depuración del 09-12-2026).
- Menú del teléfono: solo «Documentos» lleva flecha (es el único que se despliega).
- Contacto: en computador el formulario y el mapa caben en una pantalla; Nombre/Correo y Teléfono/Motivo van de a dos por fila.
- Comunidad: fondo azul como el Inicio. Noticias de educación (las mismas de `_fuente/noticias.json`) y collage «Vida escolar» con 6 fotos; al tocar una se ve completa en su formato original, con flechas, deslizar con el dedo y Escape para cerrar. Se quitaron Noticias recientes y Próximas actividades.
- Básica y Media: título «Horarios semanales 2027 y útiles escolares». **[POR VALIDAR]** colegiosme.cl aún no publica horarios ni listas 2027: los botones abren los PDF vigentes (`archivos2026`). Cuando suban los nuevos, cambiar la ruta en `_fuente/paginas/basica-y-media.html`. Útiles: 1° a 4° Básico con su lista; 5° Básico a 4° Medio usan el mismo PDF (`lista_5b_4m.pdf`).

## Ajustes 09-12-2026 (segunda ronda)

- Portadas de todas las páginas internas: la foto del colegio (`hero-fachada.webp`, valor `FOTO_ENCABEZADO` en `construir.py`). Ya no se usa `foto:` en las páginas.
- Galería de Comunidad: sin zoom por doble toque en los botones y sin el recuadro oscuro del navegador al tocar; la foto se hunde levemente con un borde dorado antes de ampliarse.
- Comunidad: el azul continúa detrás de las esquinas redondeadas de la portada y del pie (sin huecos blancos).
- Conócenos: Misión y Visión justificadas también en teléfono.
- Básica y Media: lista plegable por curso (uno abierto a la vez), sin números ni círculo decorativo. Asignaturas electivas 2027 con la misma estética y botón «Ver PDF»; se agregó el «Reglamento de postulación a electivos 2027» (PDF real de colegiosme.cl). **[POR VALIDAR]** las nóminas siguen en `archivos2026/electivos`.

## Ajustes 09-12-2026 (tercera ronda)

- Inicio, Accesos rápidos: «Conócenos» reemplaza a «Calendario escolar».
- Pie de página: Institución (Conócenos, Básica y Media, Documentos) · Comunidad (Noticias de educación, Vida escolar) · Ayuda (Matrícula 2027, Contacto). Sin Calendario ni Información Útil. Las páginas sin enlaces se eliminaron en la depuración (ver abajo).
- Contacto: el cuadro «Mensaje» ya no se puede estirar; «Motivo» es una lista desplegable propia (clases `pick__…` en `diseno.css` y `main.js`) con teclado (flechas, Enter, Escape). El `<select>` original sigue oculto y es el que se envía.

## Depuración y velocidad (09-12-2026)

Pedido de Lukas: quitar todo lo que no se usa y que la página no se sienta lenta. El sitio se ve y funciona igual.

- **Páginas eliminadas** (no tenían enlaces): busqueda, calendario-escolar, estudiantes, informacion-util, noticia, noticias y las redirecciones admision, matricula-2026 y nuestro-proyecto. También el índice del buscador (`indice-busqueda.js`), la carpeta `assets/docs/` y 11 imágenes que nadie usaba. La página 404 ahora enlaza a Documentos y Contacto.
- **`construir.py`:** sin aviso de admisión, sin `foto:`, sin índice de búsqueda ni filtros de noticias. Las páginas se marcan como no indexables con `indexar: no`.
- **CSS:** se borraron ~270 reglas de partes que ya no existen (barra de aviso, buscador, menús antiguos, galería giratoria, tarjetas y paneles viejos). Ahora se descarga un solo archivo comprimido (`sitio.css`).
- **JavaScript:** fuera la barra de aviso, filtros, galería giratoria, buscador del sitio y contadores animados.
- **Animaciones:** el encabezado ya no usa desenfoque de fondo (`backdrop-filter`), que se recalculaba en cada cuadro del scroll y era la principal causa de tirones; ahora es azul casi sólido al bajar. Las apariciones duran 0,5 s (antes 0,75–1,2 s) y recorren 16 px (antes 28 px); la portada hace su acercamiento en 1,4 s (antes 2,2–2,4 s); se quitó `will-change` de todos los elementos que aparecen (reservaba memoria gráfica para cada uno).
- **Imágenes:** fotos y logos pasados a WebP con la misma resolución (1,55 MB → 1,0 MB). Ícono de pestaña propio y pequeño (`favicon.png`). Los originales de alta calidad quedan en `originales/` (fuera del repositorio) o en el historial de git.
- **Fuentes:** Merriweather sin el eje óptico y Caveat solo en el grosor que se usa.

## Pizarra, privacidad, Instagram y vista previa (09-12-2026)

- **Pizarra del Inicio:** tarjeta «Proceso de matrícula 2027» (del miércoles 9 al jueves 17 de diciembre, 10:00 a 13:45 hrs en secretaría, con enlace a las fechas por curso). Con la tarjeta, «¡Pizarra despejada!» queda oculta. **[PENDIENTE] Quitar la tarjeta después del 17-12-2026** (está marcada con un comentario en `_fuente/paginas/index.html`).
- **Noticias:** se quitó «Cierre sorpresivo de un colegio en Quilpué». Quedan 5: si el último grupo del rotador queda incompleto, se completa con las primeras, así siempre se ven 3 sin huecos (Inicio y Comunidad).
- **Política de privacidad:** página nueva `politica-de-privacidad.html` con los datos entregados por Lukas (responsable, datos, uso, servicios externos, plazo, derechos y Ley N° 19.628 modificada por la Ley N° 21.719). Enlazada en el pie (columna Ayuda y barra inferior) y en una línea sobre «Enviar mensaje» en Contacto.
  - [POR VALIDAR] Plazo exacto de conservación de los datos.
  - [POR VALIDAR] Correo oficial para solicitudes de datos (hoy info@colegiosme.cl).
- **Instagram:** ícono en el pie, bajo los datos de contacto → instagram.com/colegiosmecl.
- **Vista previa al compartir (Open Graph):** cada página lleva título, descripción, URL absoluta e imagen `assets/img/og-sme.jpg` (1200×630), más `link rel="canonical"` (salvo la 404). La dirección base es `SITIO_URL` en `construir.py`: cambiarla al dominio definitivo junto con `RUTA_PUBLICA`.
  - [PROVISORIA] `og-sme.jpg` se armó con la foto de la fachada y el isologo del sitio porque la imagen adjunta no llegó. Si hay una versión oficial, reemplazar el archivo con el mismo nombre y tamaño.

## PIE y segunda depuración (09-12-2026)

- **Inicio:** «Integración de estudiantes con NEE» cambia a «Programa de Integración Escolar (PIE)», a pedido de la coordinadora PIE. También la descripción para Google y la vista previa al compartir (ahora 131 caracteres, ya no se corta).
  - [POR VALIDAR] La Misión (`_fuente/paginas/mision-y-vision.html`) dice «facilita la integración de estudiantes con necesidades educativas especiales». Es texto institucional y no se cambió: confirmar con el colegio si se actualiza.
- **CSS:** se quitaron 138 declaraciones que nunca se aplicaban (valores antiguos de `styles.css` que `diseno.css` vuelve a definir para el mismo selector) y 3 variables sin uso. Se comprobó en el navegador que los estilos calculados y las posiciones de todos los elementos de las 8 páginas quedan idénticos en 1536×683 y en 390 px.
- **JavaScript:** la pizarra ya no busca un contador de avisos que no existe.

