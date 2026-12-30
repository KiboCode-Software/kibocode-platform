import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Breadcrumb } from '../components/site/Breadcrumb.jsx';
import { ContactBand } from '../components/site/ContactBand.jsx';
import { Questions } from '../components/site/Questions.jsx';
import { Shot } from '../components/site/Shot.jsx';
import { SiteButton } from '../components/site/SiteButton.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { pathFor } from '../i18n/pages.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/** Página de un servicio: qué incluye, cuándo conviene y cuándo no. */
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
  const project = projects.find((item) => item.key === service.project);
  const others = services.filter((item) => item.key !== serviceKey);

  return (
    <SiteLayout>
      <div className="bg-mist">
        <Wrap className="pb-16 pt-6 md:pb-24">
          <Breadcrumb
            section={servicePage.crumb}
            anchor={servicesContent.id}
            current={service.title}
          />
          <h1 className="display mt-6 max-w-[18ch] text-4xl font-semibold leading-[1.1] text-type text-balance sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-type-soft">{service.lead}</p>
          <SiteButton href={`${config.routes.home}#${contactContent.id}`} className="mt-9">
            {uiContent.cta}
          </SiteButton>
        </Wrap>
      </div>

      <Wrap className="grid gap-16 py-20 lg:grid-cols-2 lg:gap-20">
        <List title={servicePage.includesTitle} items={service.includes} />
        <div>
          <List title={servicePage.fitsTitle} items={service.fits} />
          <h2 className="mt-12 text-lg font-semibold text-type">{servicePage.notFitsTitle}</h2>
          <p className="mt-2 max-w-[60ch] leading-relaxed text-type-soft">{service.notFits}</p>
        </div>
      </Wrap>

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
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {others.map((item) => (
              <article key={item.key}>
                <h3 className="text-xl font-semibold text-type">{item.title}</h3>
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

      <ContactBand />
    </SiteLayout>
  );
}

function List({ title, items }) {
  return (
    <div>
      <h2 className="display-tight text-2xl font-semibold text-type">{title}</h2>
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
