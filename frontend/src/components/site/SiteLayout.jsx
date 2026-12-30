import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import { WhatsAppButton } from './WhatsAppButton.jsx';
import { LanguageHint } from './LanguageHint.jsx';
import { useContent } from '../../i18n/LanguageContext.jsx';

/**
 * Marco común de las páginas públicas. `contact` cambia el botón principal y
 * `topic` es de qué trata la página: va en el mensaje de WhatsApp. El botón
 * flotante se quita donde taparía los campos.
 */
export function SiteLayout({ contact, topic, floatingButton = true, children }) {
  const { uiContent, contactContent } = useContent();
  const message =
    contact?.message ??
    (topic ? uiContent.whatsappTopic.replace('{topic}', topic) : contactContent.directMessage);

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-accent-700"
      >
        {uiContent.skip}
      </a>
      <Navbar contact={contact} />
      <main id="contenido">{children}</main>
      <Footer />
      {floatingButton && <WhatsAppButton message={message} />}
      <LanguageHint />
    </>
  );
}
