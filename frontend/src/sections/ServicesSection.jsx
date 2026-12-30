import { Wrap } from '../components/site/Wrap.jsx';
import { ServiceArt } from '../components/site/ServiceArt.jsx';
import { pathFor } from '../i18n/pages.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/* Anchos alternos: 7/5 arriba y 5/7 abajo, para que no se lea como una
   cuadrícula de cuatro cajas iguales. */
const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

/** Servicios: un panel por servicio, con su dibujo y su enlace. */
export function ServicesSection() {
  const { servicesContent, services } = useContent();
  const main = services.filter((service) => !service.parent);

  return (
    <section id={servicesContent.id} className="scroll-mt-[72px] bg-mist py-20 md:py-28">
      <Wrap>
        <h2 className="display text-3xl font-semibold text-type sm:text-4xl">
          {servicesContent.title}
        </h2>
        <p className="mt-4 max-w-[60ch] text-lg text-type-soft">{servicesContent.subtitle}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {main.map((service, index) => (
            <ServicePanel
              key={service.key}
              service={service}
              className={SPANS[index % SPANS.length]}
            />
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/** Todo el panel se puede pulsar: el enlace se estira hasta los bordes. */
function ServicePanel({ service, className }) {
  const { servicePage } = useContent();
  const { language } = useLanguage();

  return (
    <article
      className={`panel relative flex flex-col overflow-hidden rounded-xl bg-white transition-shadow duration-300 hover:shadow-[0_24px_50px_-24px_rgb(27_16_41/0.4)] ${className}`}
    >
      <ServiceArt service={service.key} className="h-52 lg:h-72" />
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="display-tight text-2xl font-semibold leading-snug text-type text-balance">
          <a
            href={pathFor(service.key, language)}
            className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent-700"
          >
            {service.title}
          </a>
        </h3>
        {service.area && <p className="mt-1 font-semibold text-accent-700">{service.area}</p>}
        <p className="mb-6 mt-3 max-w-[56ch] text-lg leading-relaxed text-type-soft">
          {service.summary}
        </p>
        <p
          aria-hidden="true"
          className="mt-auto font-semibold text-accent-700 underline decoration-accent-700/30 decoration-2 underline-offset-[6px]"
        >
          {servicePage.readMore}
        </p>
      </div>
    </article>
  );
}
