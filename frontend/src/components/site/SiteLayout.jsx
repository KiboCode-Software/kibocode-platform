import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import { LanguageHint } from './LanguageHint.jsx';
import { useContent } from '../../i18n/LanguageContext.jsx';

/** Marco común de las páginas públicas. */
export function SiteLayout({ children }) {
  const { uiContent } = useContent();

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-accent-700"
      >
        {uiContent.skip}
      </a>
      <Navbar />
      <main id="contenido">{children}</main>
      <Footer />
      <LanguageHint />
    </>
  );
}
