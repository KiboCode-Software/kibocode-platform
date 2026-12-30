import * as en from './en/index.js';
import * as es from './es.js';

/**
 * Todo el copy, por idioma. Solo para la compilación: en el navegador se usa
 * `load.js`, que trae un idioma.
 *
 * Cada paquete expone exactamente la misma forma, de modo que los
 * componentes no saben en qué idioma están: piden su contenido y lo pintan.
 * Añadir un idioma nuevo es crear su carpeta y registrarlo aquí y en `load.js`.
 */
const BUNDLES = { es, en };

export const getContent = (language) => BUNDLES[language];
