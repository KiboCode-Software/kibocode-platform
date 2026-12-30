import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Breadcrumb } from '../components/site/Breadcrumb.jsx';
import { ContactBand } from '../components/site/ContactBand.jsx';
import { Questions } from '../components/site/Questions.jsx';
import { ServiceArt } from '../components/site/ServiceArt.jsx';
import { Shot } from '../components/site/Shot.jsx';
import { SiteButton } from '../components/site/SiteButton.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { pathFor } from '../i18n/pages.js';
import { whatsappUrl } from '../config/site.config.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/**
 * Página de un servicio. Los de software cuentan qué incluyen y cuándo
 * convienen; un servicio puede traer en `groups` sus propios bloques, y en
 * `contact` su propio cierre cuando no aplica el diagnóstico gratis.
 */
export function ServicePage({ serviceKey }) {
  const {
    services,
    servicePage,
    servicesContent,
    projects,
    projectPage,
    contactContent,
    uiContent,
  } = useContent();
  const { language, config } = useLanguage();
  const service = services.find((item) => item.key === serviceKey);
  const groups = service.groups ?? [
    { title: servicePage.includesTitle, items: service.includes },
    { title: servicePage.fitsTitle, items: service.fits },
  ];
  const project = projects.find((item) => item.key === service.project);
  /* Los tres siguientes de la lista, dando la vuelta al llegar al final. El pie
     de página ya enlaza todos. */
  const position = services.indexOf(service);
  const others = [1, 2, 3].map((step) => services[(position + step) % services.length]);

  return (
    <SiteLayout contact={service.contact}>
      <div className="bg-mist">
        <Wrap className="pb-16 pt-6 md:pb-24">
          <Breadcrumb
            section={servicePage.crumb}
            anchor={servicesContent.id}
            current={service.title}
          />
          <div className="mt-6 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="display max-w-[18ch] text-4xl font-semibold leading-[1.1] text-type text-balance sm:text-5xl">
                {service.title}
              </h1>
              {service.area && (
                <p className="mt-4 text-lg font-semibold text-accent-700">{service.area}</p>
              )}
              <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-type-soft">{service.lead}</p>
              {service.contact ? (
                <SiteButton
                  href={whatsappUrl(service.contact.message)}
                  target="_blank"
                  rel="noopener"
                  className="mt-9"
                >
                  {service.contact.label}
                </SiteButton>
              ) : (
                <SiteButton href={`${config.routes.home}#${contactContent.id}`} className="mt-9">
                  {uiContent.cta}
                </SiteButton>
              )}
            </div>
            <ServiceArt service={serviceKey} className="aspect-[16/10] rounded-xl" />
          </div>
        </Wrap>
      </div>

      <Wrap className="grid gap-16 py-20 lg:grid-cols-2 lg:gap-20">
        {groups.map((group) => (
          <List key={group.title} {...group} />
        ))}
        {service.notFits && (
          <div className="lg:col-start-2 lg:-mt-6">
            <h2 className="text-lg font-semibold text-type">{servicePage.notFitsTitle}</h2>
            <p className="mt-2 max-w-[60ch] leading-relaxed text-type-soft">{service.notFits}</p>
          </div>
        )}
      </Wrap>

      {project && (
        <section className="border-t border-rule py-20">
          <Wrap className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div>
              <h2 className="display text-3xl font-semibold text-type">{servicePage.projectTitle}</h2>
              <p className="mt-5 text-lg leading-relaxed text-type-soft">
                <strong className="font-semibold text-type">{project.name}.</strong> {project.summary}
              </p>
              <TextLink href={pathFor(project.key, language)} className="mt-3">
                {projectPage.readMore}
              </TextLink>
            </div>
            <Shot {...project.shots[2]} sizes="(min-width: 1024px) 720px, calc(100vw - 40px)" />
          </Wrap>
        </section>
      )}

      <section className="bg-mist py-20">
        <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 className="display text-3xl font-semibold leading-tight text-type text-balance">
            {servicePage.questionsTitle}
          </h2>
          <Questions items={service.questions} />
        </Wrap>
      </section>

      <section className="py-20">
        <Wrap>
          <h2 className="display text-3xl font-semibold text-type">{servicePage.otherTitle}</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <article key={item.key}>
                <h3 className="text-xl font-semibold text-type">{item.title}</h3>
                {item.area && <p className="mt-1 font-semibold text-accent-700">{item.area}</p>}
                <p className="mt-2 max-w-[52ch] leading-relaxed text-type-soft">{item.summary}</p>
                <TextLink href={pathFor(item.key, language)}>
                  {servicePage.readMore}
                  <span className="sr-only">: {item.title}</span>
                </TextLink>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      <ContactBand contact={service.contact} />
    </SiteLayout>
  );
}

function List({ title, items, note }) {
  return (
    <div>
      <h2 className="display-tight text-2xl font-semibold text-type">{title}</h2>
      {note && <p className="mt-2 text-type-soft">{note}</p>}
      <ul className="mt-5 border-t border-rule-strong">
        {items.map((item) => (
          <li key={item} className="border-b border-rule py-4 leading-relaxed text-type">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
