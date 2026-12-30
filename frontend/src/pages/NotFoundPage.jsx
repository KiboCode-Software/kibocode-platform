import { useEffect } from 'react';

import { SiteButton } from '../components/site/SiteButton.jsx';
import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/**
 * Página para direcciones que no existen.
 *
 * El HTML que se sirve (`404.html`) es uno solo para todos los idiomas, así
 * que el título y el idioma del documento se ajustan aquí.
 */
export function NotFoundPage() {
  const { notFoundContent } = useContent();
  const { config } = useLanguage();
  const { eyebrow, title, text, homeLabel, pageTitle } = notFoundContent;

  useEffect(() => {
    document.title = pageTitle;
    document.documentElement.lang = config.htmlLang;
  }, [pageTitle, config.htmlLang]);

  return (
    <SiteLayout>
      <Wrap className="py-24 md:py-36">
        <p className="font-semibold text-accent-700">{eyebrow}</p>
        <h1 className="display mt-3 text-4xl font-semibold text-type sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-type-soft">{text}</p>
        <SiteButton href={config.routes.home} className="mt-9">
          {homeLabel}
        </SiteButton>
      </Wrap>
    </SiteLayout>
  );
}
