import { Wrap } from '../components/site/Wrap.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { pathFor } from '../i18n/pages.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/** Servicios en filas: qué es, qué problema resuelve y qué hacemos. */
export function ServicesSection() {
  const { servicesContent, services, servicePage } = useContent();
  const { language } = useLanguage();

  return (
    <section id={servicesContent.id} className="scroll-mt-[72px] bg-mist py-20 md:py-28">
      <Wrap>
        <h2 className="display text-3xl font-semibold text-type sm:text-4xl">
          {servicesContent.title}
        </h2>

        <div className="mt-12 border-t border-rule-strong">
          {services.map((service) => (
            <article
              key={service.key}
              className="grid gap-x-12 gap-y-4 border-b border-rule-strong py-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:py-11"
            >
              <div>
                <h3 className="display-tight text-2xl font-semibold leading-snug text-type text-balance">
                  {service.title}
                </h3>
                {service.area && (
                  <p className="mt-2 font-semibold text-accent-700">{service.area}</p>
                )}
              </div>
              <div className="max-w-[62ch]">
                <p className="text-lg leading-relaxed text-type">{service.problem}</p>
                <p className="mt-3 text-lg leading-relaxed text-type-soft">{service.summary}</p>
                <TextLink href={pathFor(service.key, language)} className="mt-3">
                  {servicePage.readMore}
                  <span className="sr-only">: {service.title}</span>
                </TextLink>
              </div>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
