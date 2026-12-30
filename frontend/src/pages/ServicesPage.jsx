import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Breadcrumb } from '../components/site/Breadcrumb.jsx';
import { ContactBand } from '../components/site/ContactBand.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { pathFor } from '../i18n/pages.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/** Índice de servicios: los principales, cada uno con sus páginas hijas. */
export function ServicesPage() {
  const { services, servicePage, servicesPage } = useContent();
  const { language } = useLanguage();

  return (
    <SiteLayout>
      <div className="bg-mist">
        <Wrap className="pb-14 pt-6 md:pb-20">
          <Breadcrumb current={servicePage.crumb} />
          <h1 className="display mt-6 max-w-[20ch] text-4xl font-semibold leading-[1.1] text-type text-balance sm:text-5xl">
            {servicesPage.title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-type-soft">
            {servicesPage.subtitle}
          </p>
        </Wrap>
      </div>

      <Wrap className="py-16 md:py-20">
        <div className="border-t border-rule-strong">
          {services
            .filter((service) => !service.parent)
            .map((service) => (
              <article
                key={service.key}
                className="grid gap-x-16 gap-y-3 border-b border-rule py-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
              >
                <div>
                  <h2 className="display-tight text-2xl font-semibold leading-snug text-type text-balance">
                    {service.title}
                  </h2>
                  {service.area && (
                    <p className="mt-1 font-semibold text-accent-700">{service.area}</p>
                  )}
                </div>
                <div>
                  <p className="max-w-[60ch] text-lg leading-relaxed text-type-soft">
                    {service.lead}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-8">
                    <TextLink href={pathFor(service.key, language)}>
                      {servicePage.readMore}
                      <span className="sr-only">: {service.title}</span>
                    </TextLink>
                    {services
                      .filter((child) => child.parent === service.key)
                      .map((child) => (
                        <TextLink key={child.key} href={pathFor(child.key, language)}>
                          {child.title}
                        </TextLink>
                      ))}
                  </div>
                </div>
              </article>
            ))}
        </div>
      </Wrap>
      <ContactBand />
    </SiteLayout>
  );
}
