import { renderToString } from 'preact-render-to-string';

import App from './App.jsx';
import { getContent } from './content/index.js';
import { languageFromPath } from './i18n/languages.js';

/**
 * Punto de entrada del pre-renderizado.
 *
 * Genera el HTML de una ruta en tiempo de compilación para que los
 * rastreadores reciban el contenido ya escrito, sin depender de que ejecuten
 * JavaScript. El resultado se hidrata en el navegador.
 */
export function render(path) {
  return renderToString(<App initialPath={path} content={getContent(languageFromPath(path))} />);
}
