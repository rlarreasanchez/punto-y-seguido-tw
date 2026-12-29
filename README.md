<h1 align="center">Punto y seguido · Tailwind</h1>

<p align="center">
  Versión <em>utility-first</em> del sitio de <strong>Punto y seguido</strong>, unas jornadas y concurso literario, creada para la PEC 3 de <em>Herramientas HTML y CSS II</em> (UOC).
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white" alt="Sass">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Parcel-21374B?logo=parcel&logoColor=white" alt="Parcel">
</p>

---

Este proyecto recrea la Portada y la página de Ponentes de [Punto y seguido](https://github.com/rlarreasanchez/punto-y-seguido) (PEC 2) con el paradigma _utility-first_ de [Tailwind CSS v4](https://tailwindcss.com). Es la PEC 3 de la asignatura Herramientas HTML y CSS II del [Máster Universitario en Desarrollo de Sitios y Aplicaciones Web](https://estudis.uoc.edu/es/masters-universitarios/desarrollo-sitios-aplicaciones-web/presentacion) de la [UOC](https://www.uoc.edu).

El proyecto parte del [UOC Boilerplate](https://github.com/uoc-advanced-html-css/uoc-boilerplate) (Parcel + Sass). A diferencia de la PEC 2, no usa Bootstrap ni Stylelint: la maquetación se hace con clases de utilidad directamente en el HTML.

## Páginas

| Página   | Archivo             | Contenido                                                                                                  |
| -------- | ------------------- | ---------------------------------------------------------------------------------------------------------- |
| Portada  | `src/index.html`    | Póster de presentación con cinta de texto, agenda por días, banda del concurso con cuenta atrás y galería. |
| Ponentes | `src/ponentes.html` | Retícula de tarjetas de ponente y guía para elegir ponente según dónde se atasca el texto.                  |
| IA       | `src/ia.html`       | Página generada con una herramienta de IA a partir de un diseño, con sus propios estilos en `ia.css`.      |

## Características

- **Tailwind CSS v4** integrado en Parcel con `@tailwindcss/postcss` (`.postcssrc`) e importado desde Sass, con `@source` para analizar los HTML de `src/`.
- **Tema propio** con `@theme` (`_variables.scss`): solo existe la paleta de la PEC 2 (`brand`, `lime`, `coral`, `paper`, `ink`…), sus dos familias tipográficas, los _breakpoints_ `sm`, `md` y `lg`, el ancho de página y las animaciones del póster.
- **Capas de cascada** (`theme, base, vendor, components, utilities`): los estilos de AOS y Swiper van en `vendor`, por debajo de las utilidades.
- **Clases extraídas con `@apply`** (`_components.scss`) solo para los patrones repetidos: `card`, `page-container`, `section-heading` y `link-arrow`.
- **Componentes con `posthtml-include` y _locals_** (`src/views/`): `poster-link`, `agenda-day`, `speaker-card` y `speaker-card-body`, además de la cabecera, el pie y el logotipo compartidos.
- **Container queries** (`@container`, `@[56rem]:`) para que la agenda, las tarjetas de ponente y la guía se adapten al espacio de su contenedor y no al de la ventana.
- **Galería de la portada** con Swiper (`gallery.js`) y **cuenta atrás** del concurso (`countdown.js`); sin JavaScript queda la fecha escrita en el HTML.
- **Añadir al calendario**: archivos `.ics` de cada sesión en `src/assets/calendar/`.
- **Movimiento**: AOS al hacer scroll, póster con entrada escalonada y cinta de texto con pausa (`marquee.js`, `poster.js`), y efectos hover que animan solo `transform`, `opacity` y `filter`. Todo respeta `prefers-reduced-motion` con las variantes `motion-safe:`.
- **Cabecera responsive**: menú horizontal desde `md` y botón hamburguesa por debajo; `nav.js` marca la página actual.
- Tipografías autoalojadas con Fontsource (Bricolage Grotesque y Schibsted Grotesk).
- Transpilación y minificación de CSS, HTML y JS con Parcel, y transformación de imágenes con `sharp`.

## Dependencias

- **Tailwind CSS v4** y **@tailwindcss/postcss**: framework de utilidades y su plugin de PostCSS.
- **AOS**: animaciones de aparición al hacer scroll.
- **Swiper**: carrusel de la galería de la portada.
- **@fontsource-variable**: Bricolage Grotesque y Schibsted Grotesk autoalojadas.
- **posthtml-include**: parciales HTML con _locals_.

## Requisitos

[Node.js](https://nodejs.org/) >= 18 (el archivo `.nvmrc` indica la versión usada en desarrollo).

## Puesta en marcha

```bash
git clone https://github.com/rlarreasanchez/punto-y-seguido-tw.git
cd punto-y-seguido-tw
npm install
npm run dev
```

El servidor de desarrollo se abre en <http://localhost:8123> con recarga automática.

## Comandos

| Comando         | Descripción                                                            |
| --------------- | ---------------------------------------------------------------------- |
| `npm run dev`   | Limpia cachés y arranca el servidor de desarrollo con recarga en vivo. |
| `npm run build` | Genera la versión optimizada en `dist/`, lista para publicar.          |
| `npm run clean` | Elimina `dist/` y las carpetas de caché.                               |
| `npm test`      | Muestra un mensaje si el entorno funciona correctamente.               |

## Estructura

```text
src/
├── index.html · ponentes.html · ia.html
├── views/                 # Parciales y componentes (header, footer, logo, poster-link, agenda-day, speaker-card…)
└── assets/
    ├── calendar/          # Archivos .ics de cada sesión
    ├── images/
    ├── scripts/           # main.js · countdown · gallery · marquee · nav · poster
    └── styles/
        ├── main.scss      # Punto de entrada
        ├── ia.css         # Estilos de la página generada con IA
        ├── _dependencies.scss   # Capas, Tailwind, fuentes, AOS y Swiper
        ├── _variables.scss      # Tema de Tailwind (@theme)
        ├── _base.scss
        └── components/    # Clases extraídas con @apply
```

Todo el contenido vive en `src/`; `dist/` se genera al compilar y no se versiona.

## Despliegue

Ejecuta `npm run build` y publica el contenido de `dist/`. En [Netlify](https://www.netlify.com) usa `npm run build` como comando de build y `dist` como directorio de publicación.

- Repositorio: <https://github.com/rlarreasanchez/punto-y-seguido-tw>
- Sitio publicado: <https://symphonious-raindrop-8d3691.netlify.app>
- Proyecto original (PEC 2): <https://github.com/rlarreasanchez/punto-y-seguido>

## Créditos y licencia

Proyecto desarrollado por Rafael Larrea a partir del UOC Boilerplate de Jordi Tarrida, publicado bajo licencia MIT. Este proyecto se distribuye también bajo licencia MIT.
