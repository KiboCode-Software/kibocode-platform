import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App.jsx';
import { loadContent } from './content/load.js';
import { languageFromPath } from './i18n/languages.js';
import './styles/index.css';

const container = document.getElementById('root');

loadContent(languageFromPath(window.location.pathname)).then((content) => {
  // Si el HTML llega pre-renderizado desde la compilación, se hidrata en vez de
  // volver a pintarlo: se conserva el contenido que ya ve el usuario (y el
  // rastreador) y se evita el parpadeo.
  if (container.hasChildNodes()) {
    hydrateRoot(container, <App content={content} />);
  } else {
    createRoot(container).render(<App content={content} />);
  }
});
