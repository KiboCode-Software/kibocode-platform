# KiboCode — frontend

Preact (con la API de React) + Vite 6 + Tailwind 4. Contiene el sitio público, claro, y la
plataforma interna, oscura (clase `.plataforma`). No se enlazan entre sí.

## Arrancar

```bash
npm install
npm run dev        # http://localhost:5173
```

La plataforma necesita además el backend corriendo (ver `../backend/README.md`).

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Compila a `dist/` |
| `npm run preview` | Sirve `dist/` como en producción |

## Estructura

```
src/
├── config/       site.config.js — datos de contacto, rutas, URL de la API
├── content/      todo el copy, separado de los componentes
├── i18n/         idiomas y pages.js, el mapa de páginas públicas
├── components/   site/ (sitio público) y ui/ (compartidos y plataforma)
├── sections/     secciones de la portada
├── pages/        portada, proyecto, servicio, privacidad, 404 y plataforma
├── hooks/        useRoute, useContactForm
├── platform/     plataforma interna
│   ├── api/      cliente HTTP con JWT y refresco de token
│   ├── auth/     sesión persistida
│   ├── views/    login, documentos, clientes, proyectos, portal
│   └── components/
└── styles/       index.css — tokens de la paleta
```

Dos reglas que sostienen la organización:

1. **El copy no vive en los componentes.** Está en `content/`, así que cambiar
   textos no implica tocar JSX.
2. **La configuración tiene un solo lugar.** WhatsApp, correo y rutas salen de
   `config/site.config.js`.

## SEO

Cada página pública está en **`src/i18n/pages.js`**, con su dirección en cada
idioma. De ahí salen el router, el selector de idioma, los `hreflang` y el
sitemap. El título y la descripción de cada proyecto y servicio van en su
contenido (`content/projects.content.js`, `content/services.content.js`); los
de la portada y el aviso, en `config/seo.config.js`.

`scripts/prerender.js` escribe los metadatos y los datos estructurados
(`config/structured-data.js`) en el HTML de cada página, y `vite-seo-plugin.js`
genera `robots.txt` y `sitemap.xml`. Al cambiar el contenido público, actualiza
`contentUpdated` en `seo.config.js`.

### Añadir un proyecto

1. Entrada en `src/i18n/pages.js` con `type: 'project'` y su ruta por idioma.
2. Su contenido, con la misma `key`, en los dos `projects.content.js`.
3. Capturas 16:10 en `public/proyectos/`, en dos anchos:
   `<nombre>-800.webp` y `<nombre>-1600.webp`.
4. Imagen para redes de 1200×630 en `public/og/<key>.jpg`.

Un servicio nuevo sigue los pasos 1 y 2 (`type: 'service'`,
`services.content.js`) y necesita su dibujo en `components/site/ServiceArt.jsx`
y su imagen para redes en `public/og/servicio-<key>.jpg`. Con `parent` tiene
página propia, pero no sale en la portada.

Una guía (`type: 'guide'`, `guides.content.js`) existe solo en español y usa la
imagen del servicio que indica en `service`.

Solo hechos que se puedan comprobar, y ninguna captura con datos reales.

**`npm run build` pre-renderiza las páginas públicas a HTML estático**: el
contenido queda escrito en `dist/index.html`, `dist/privacidad.html`…, de modo que los rastreadores no dependen de ejecutar JavaScript. En el
navegador React hidrata ese mismo marcado.

> Al pre-renderizar, **nada que dependa del navegador puede decidir el marcado
> durante el render** (`window`, `localStorage`, `prefers-reduced-motion`…): el
> servidor produciría un HTML distinto y la hidratación fallaría. Ese estado va
> dentro de un efecto. `npm run build:client-only` compila sin pre-render si
> hiciera falta descartarlo al depurar.

El dominio de producción es **www.kibocode.lat** (Vercel redirige allí la
versión sin `www`), definido en `seo.config.js`
(`siteUrl`). De ahí salen la URL canónica, las etiquetas Open Graph y el
sitemap, así que cambiarlo en ese único sitio actualiza todo.

## Marca

El isotipo es `public/logo-mark.svg` (lo usa `ui/Logo.jsx`); `logo.svg` y
`logo.png` (512×512) son el favicon. Las tipografías están en `public/fonts/`
(licencia SIL Open Font), sin peticiones a Google.

> No lo pongas en `dist/`: esa carpeta es la salida del build y Vite la vacía
> en cada compilación, además de estar en `.gitignore`, así que el archivo se
> perdería al desplegar. La versión a tamaño completo para los PDF está en
> `../backend/assets/logo.png`.

## Rutas

| Ruta | Vista |
|---|---|
| `/` y `/en` | Portada |
| `/proyectos/…` y `/en/projects/…` | Caso de un proyecto |
| `/servicios/…` y `/en/services/…` | Página de un servicio |
| `/servicios` y `/en/services` | Índice de servicios |
| `/guias` y `/guias/…` | Guías, solo en español |
| `/calculadora-de-tareas-manuales` y `/en/manual-task-calculator` | Calculadora de horas |
| `/privacidad` y `/en/privacy` | Aviso de privacidad |
| `/plataforma` | Plataforma interna (no enlazada desde la landing) |
| cualquier otra | Página 404 (`404.html`) |

El enrutado es propio y mínimo (`hooks/useRoute.js`, basado en `pathname`), sin
librería externa. El build genera un HTML por ruta (`en.html`,
`plataforma.html`…) y el servidor debe servirlos sin la extensión: en Vercel lo
hace `cleanUrls` (`vercel.json`) y en nginx, `../deploy/nginx.conf`.

Al entrar a `/plataforma` se consulta `/api/auth/health/`. Si el backend no
responde, se muestra la pantalla de mantenimiento; cuando vuelve a estar
activo, el panel aparece sin tocar nada.

## Medición

`lib/visits.js` cuenta visitas y contactos con Vercel Web Analytics, sin cookies.
Hay que activarlo en el panel del proyecto y solo funciona en `kibocode.lat`. Los
contactos salen como páginas: `/clic-whatsapp/…`, `/clic-llamada/…`,
`/clic-correo/…` y `/formulario/…`, seguidas de la página de origen.

## Seguridad

`vercel.json` define las cabeceras, incluida una política de contenido (CSP) que
solo admite scripts propios y el píxel de TikTok. Si se añade otro servicio
externo, o `VITE_API_URL` apunta a otro dominio, hay que autorizarlo ahí.

## API

Las peticiones van al mismo origen (`/api/...`). En desarrollo el proxy de
`vite.config.js` las manda a `http://localhost:8000`; en producción lo hace
nginx. Por eso el build no contiene ninguna URL y sirve para cualquier dominio
sin recompilar.

Variables opcionales (ver `.env.example`): `VITE_PROXY_TARGET` si el backend
local usa otro puerto, `VITE_API_URL` si algún día la API vive en otro dominio.
