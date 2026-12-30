/**
 * Contenido de un idioma, para el navegador. Va aparte del código para que
 * nadie descargue los textos del idioma que no está leyendo.
 *
 * `scripts/prerender.js` precarga el archivo que toca en cada página.
 */
const LOADERS = {
  es: () => import('./es.js'),
  en: () => import('./en/index.js'),
};

export const loadContent = (language) => LOADERS[language]();
