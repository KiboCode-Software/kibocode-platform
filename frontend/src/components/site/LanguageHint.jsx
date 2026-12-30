import { useEffect, useState } from 'react';

import { getContent } from '../../content/index.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { detectBrowserLanguage } from '../../i18n/languages.js';
import { pathFor, resolvePath } from '../../i18n/pages.js';
import { getPreferredLanguage, setPreferredLanguage } from '../../i18n/preferredLanguage.js';

/**
 * Ofrece la página en el idioma del navegador, sin cambiarla por su cuenta.
 *
 * Antes se redirigía. El robot de Google navega como un usuario en inglés,
 * así que al entrar en la portada en español acababa en `/en` y podía dejar
 * de indexar la principal. Una sugerencia sirve al visitante sin ese riesgo.
 */
export function LanguageHint() {
  const { language, path } = useLanguage();
  const [suggested, setSuggested] = useState(null);

  useEffect(() => {
    if (getPreferredLanguage()) return;
    const browser = detectBrowserLanguage();
    if (browser && browser !== language) setSuggested(browser);
  }, [language]);

  const page = resolvePath(path);
  if (!suggested || !page?.paths[suggested]) return null;

  const { text, action, dismiss } = getContent(suggested).languageHint;

  return (
    <aside
      lang={suggested}
      className="fixed inset-x-4 bottom-20 z-40 flex flex-wrap items-center gap-x-5 rounded-xl bg-night px-5 py-2 text-sm text-white shadow-xl sm:left-auto sm:right-6 sm:max-w-lg lg:bottom-4"
    >
      <p>{text}</p>
      <a
        href={pathFor(page.key, suggested)}
        onClick={() => setPreferredLanguage(suggested)}
        className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4"
      >
        {action}
      </a>
      <button
        type="button"
        onClick={() => {
          setPreferredLanguage(language);
          setSuggested(null);
        }}
        className="min-h-[44px] text-night-soft hover:text-white"
      >
        {dismiss}
      </button>
    </aside>
  );
}
