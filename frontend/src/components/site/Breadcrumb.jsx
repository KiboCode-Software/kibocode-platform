import { useContent, useLanguage } from '../../i18n/LanguageContext.jsx';

/** Ruta de navegación: inicio, sección (si la hay) y página actual. */
export function Breadcrumb({ section, href, current }) {
  const { uiContent } = useContent();
  const { config } = useLanguage();
  const { home } = config.routes;
  const link = 'inline-flex min-h-[44px] items-center hover:text-accent-700 hover:underline';

  return (
    <nav aria-label={uiContent.breadcrumb} className="text-sm text-type-soft">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li>
          <a href={home} className={link}>
            {uiContent.home}
          </a>
        </li>
        <li aria-hidden="true">/</li>
        {section && (
          <>
            <li>
              <a href={href} className={link}>
                {section}
              </a>
            </li>
            <li aria-hidden="true">/</li>
          </>
        )}
        <li aria-current="page" className="text-type">
          {current}
        </li>
      </ol>
    </nav>
  );
}
