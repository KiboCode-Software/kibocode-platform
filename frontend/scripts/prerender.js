/**
 * Pre-renderiza las páginas públicas a HTML estático, una por idioma.
 *
 * Toma el bundle de servidor, renderiza cada ruta y escribe el resultado
 * dentro de `<div id="root">` del HTML compilado. Los rastreadores reciben
 * el contenido ya escrito sin ejecutar JavaScript; en el navegador, React
 * hidrata ese mismo marcado.
 *
 * Escribe además los metadatos de cada página: título, descripción, URL
 * canónica, imagen para redes, datos estructurados y los enlaces `hreflang`
 * que le dicen al buscador qué versión mostrarle a quién.
 */

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { seo, siteUrl } from '../src/config/seo.config.js';
import { buildStructuredData } from '../src/config/structured-data.js';
import { LANGUAGES } from '../src/i18n/languages.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');
const SSR_DIST = join(ROOT, '.ssr');
const EMPTY_ROOT = '<div id="root"></div>';

/** Páginas que pinta React en el navegador y que no deben indexarse. */
const SHELLS = {
  'plataforma.html': { title: 'Plataforma | KiboCode', themeColor: '#0f0f0f' },
  // Vercel sirve este archivo, con código 404, en las rutas que no existen.
  '404.html': { title: 'Página no encontrada | KiboCode' },
};

async function main() {
  const { render } = await import(pathToFileURL(join(SSR_DIST, 'entry-server.js')).href);
  const template = await readFile(join(DIST, 'index.html'), 'utf8');

  if (!template.includes(EMPTY_ROOT)) {
    throw new Error('No se encontró <div id="root"></div> en dist/index.html');
  }

  const manifest = JSON.parse(await readFile(join(DIST, '.vite/manifest.json'), 'utf8'));
  const contentFile = {
    es: manifest['src/content/es.js'].file,
    en: manifest['src/content/en/index.js'].file,
  };

  for (const page of seo.pages) {
    // Con función y no con texto: `replace` interpreta los `$` del contenido.
    const html = withHead(template, page, contentFile[page.lang]).replace(
      EMPTY_ROOT,
      () => `<div id="root">${render(page.path)}</div>`,
    );

    // Archivo plano (`en/privacy.html`) para que se sirva en su URL limpia,
    // sin la redirección a la versión con barra final.
    const file = page.path === '/' ? 'index.html' : `${page.path.replace(/^\//, '')}.html`;
    const target = join(DIST, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html, 'utf8');
    console.log(`  pre-renderizado  ${page.path} → dist/${file}`);
  }

  for (const [file, { title, themeColor }] of Object.entries(SHELLS)) {
    let html = setTitle(template, title).replace(
      '</head>',
      '<meta name="robots" content="noindex, nofollow"></head>',
    );
    if (themeColor) {
      html = html.replace(/(<meta name="theme-color" content=")[^"]*/, `$1${themeColor}`);
    }
    await writeFile(join(DIST, file), html, 'utf8');
    console.log(`  sin contenido    → dist/${file}`);
  }

  await rm(join(DIST, '.vite'), { recursive: true, force: true });
  await rm(SSR_DIST, { recursive: true, force: true });
}

const setTitle = (html, title) =>
  html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(title)}</title>`);

function withHead(template, page, contentFile) {
  const { htmlLang, ogLocale } = LANGUAGES[page.lang];
  const url = absolute(page.path);
  const image = absolute(page.image.url);
  const siblings = seo.pages.filter((otra) => otra.key === page.key);

  const tags = [
    // Los textos del idioma, a la vez que el código y no después.
    `<link rel="modulepreload" crossorigin href="/${contentFile}">`,
    meta('name', 'description', page.description),
    meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1'),
    `<link rel="canonical" href="${url}">`,

    ...siblings.map(
      (otra) =>
        `<link rel="alternate" hreflang="${LANGUAGES[otra.lang].htmlLang}" href="${absolute(otra.path)}">`,
    ),
    // `x-default`: cuál servir a quien no encaje en ningún idioma declarado.
    `<link rel="alternate" hreflang="x-default" href="${absolute(siblings.find((otra) => otra.lang === 'es').path)}">`,

    /* Open Graph: WhatsApp, LinkedIn, Facebook */
    meta('property', 'og:type', page.type === 'guide' ? 'article' : 'website'),
    meta('property', 'og:site_name', seo.siteName),
    meta('property', 'og:locale', ogLocale),
    ...siblings
      .filter((otra) => otra.lang !== page.lang)
      .map((otra) => meta('property', 'og:locale:alternate', LANGUAGES[otra.lang].ogLocale)),
    meta('property', 'og:url', url),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', page.image.width),
    meta('property', 'og:image:height', page.image.height),
    meta('property', 'og:image:alt', page.image.alt),

    /* X hereda de Open Graph todo menos el formato. */
    meta('name', 'twitter:card', 'summary_large_image'),

    // `<` escapado: un `</script>` dentro del texto cerraría la etiqueta.
    `<script type="application/ld+json">${JSON.stringify(buildStructuredData(page)).replace(/</g, '\\u003c')}</script>`,
  ];

  return setTitle(template, page.title)
    .replace(/<html lang="[^"]*"/, `<html lang="${htmlLang}"`)
    .replace('</head>', () => `${tags.join('\n    ')}\n  </head>`);
}

const meta = (attr, name, content) =>
  `<meta ${attr}="${name}" content="${escape(String(content))}">`;

const absolute = (path) => `${siteUrl}${path}`;

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

main().catch((error) => {
  console.error('\nFalló el pre-renderizado:\n', error);
  process.exit(1);
});
