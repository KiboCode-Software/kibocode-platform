import { contentUpdated, seo, siteUrl } from './src/config/seo.config.js';

/**
 * Genera `robots.txt` y `sitemap.xml` a partir del mapa de páginas.
 *
 * Los metadatos de cada página los escribe `scripts/prerender.js`, que es
 * quien conoce la ruta que se está generando.
 */
export function seoPlugin() {
  return {
    name: 'kibocode-seo',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
    },
  };
}

function robotsTxt() {
  const lines = ['User-agent: *', 'Allow: /'];
  seo.disallow.forEach((path) => lines.push(`Disallow: ${path}`));
  lines.push('', `Sitemap: ${siteUrl}/sitemap.xml`, '');
  return lines.join('\n');
}

function sitemapXml() {
  // Cada URL declara sus traducciones: es lo que evita que las versiones en
  // distintos idiomas compitan entre sí como contenido duplicado.
  const urls = seo.pages
    .map((page) => {
      const alternates = seo.pages
        .filter((otra) => otra.key === page.key)
        .map(
          (otra) =>
            `    <xhtml:link rel="alternate" hreflang="${otra.lang}" href="${siteUrl}${otra.path}"/>`,
        );
      const images = (page.shots ?? []).map(
        (shot) =>
          `    <image:image><image:loc>${siteUrl}/proyectos/${shot.file}-1600.webp</image:loc></image:image>`,
      );

      return [
        '  <url>',
        `    <loc>${siteUrl}${page.path}</loc>`,
        `    <lastmod>${contentUpdated}</lastmod>`,
        ...alternates,
        ...images,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}
