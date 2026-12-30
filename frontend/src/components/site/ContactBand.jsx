import { Wrap } from './Wrap.jsx';
import { SiteButton } from './SiteButton.jsx';
import { useContent, useLanguage } from '../../i18n/LanguageContext.jsx';
import { scheduleUrl, whatsappUrl } from '../../config/site.config.js';

/**
 * Cierre de las páginas interiores: lleva al formulario de la portada, o a
 * WhatsApp si la página trae su propio `contact`.
 */
export function ContactBand({ contact }) {
  const { contactContent, uiContent } = useContent();
  const { language, config } = useLanguage();

  return (
    <section className="bg-night text-white">
      <Wrap className="flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div>
          <h2 className="display text-3xl font-semibold leading-tight text-balance">
            {contact?.title ?? contactContent.title}
          </h2>
          <p className="mt-3 max-w-[52ch] text-night-soft">{contactContent.replyNote}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          {contact ? (
            <SiteButton
              variant="light"
              href={whatsappUrl(contact.message)}
              target="_blank"
              rel="noopener"
            >
              {contact.label}
            </SiteButton>
          ) : (
            <>
              <SiteButton variant="light" href={`${config.routes.home}#${contactContent.id}`}>
                {uiContent.cta}
              </SiteButton>
              <SiteButton
                variant="outlineLight"
                href={scheduleUrl(language)}
                target="_blank"
                rel="noopener"
              >
                {contactContent.scheduleLabel}
              </SiteButton>
            </>
          )}
        </div>
      </Wrap>
    </section>
  );
}
