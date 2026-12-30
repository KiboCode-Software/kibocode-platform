import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Breadcrumb } from '../components/site/Breadcrumb.jsx';
import { ContactBand } from '../components/site/ContactBand.jsx';
import { GuideList } from '../components/site/GuideList.jsx';
import { ServiceArt } from '../components/site/ServiceArt.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { pathFor } from '../i18n/pages.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/** Una guía: la respuesta corta primero y el detalle después. */
export function GuidePage({ guideKey }) {
  const { guides, guidesPage, services, servicePage } = useContent();
  const { language } = useLanguage();
  const guide = guides.find((item) => item.key === guideKey);
  const service = services.find((item) => item.key === guide.service);
  const others = guides.filter((item) => item.key !== guideKey);

  return (
    <SiteLayout contact={service.contact} topic={service.title}>
      <div className="bg-mist">
        <Wrap className="pb-14 pt-6 md:pb-20">
          <Breadcrumb
            section={guidesPage.crumb}
            href={pathFor('guias', language)}
            current={guide.title}
          />
          <h1 className="display mt-6 max-w-[22ch] text-4xl font-semibold leading-[1.1] text-type text-balance sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-6 max-w-[62ch] text-xl leading-relaxed text-type-soft">{guide.intro}</p>
        </Wrap>
      </div>

      <Wrap className="grid gap-16 py-16 md:py-20 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-20">
        <article className="grid gap-12">
          {guide.sections.map((section) => (
            <Section key={section.title} {...section} />
          ))}
        </article>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <ServiceArt service={service.key} className="aspect-[2/1] rounded-xl" />
          <p className="mt-6 text-type-soft">{guidesPage.serviceTitle}</p>
          <h2 className="mt-1 text-xl font-semibold text-type">{service.title}</h2>
          {service.area && <p className="mt-1 font-semibold text-accent-700">{service.area}</p>}
          <p className="mt-2 leading-relaxed text-type-soft">{service.summary}</p>
          <TextLink href={pathFor(service.key, language)}>{servicePage.readMore}</TextLink>
        </aside>
      </Wrap>

      <section className="bg-mist py-20">
        <Wrap>
          <h2 className="display mb-8 text-3xl font-semibold text-type">{guidesPage.otherTitle}</h2>
          <GuideList items={others} />
        </Wrap>
      </section>

      <ContactBand contact={service.contact} />
    </SiteLayout>
  );
}

function Section({ title, paragraphs = [], list, after, link }) {
  return (
    <section>
      <h2 className="display-tight text-2xl font-semibold leading-snug text-type text-balance">
        {title}
      </h2>
      {paragraphs.map((text) => (
        <p key={text} className="mt-4 max-w-[68ch] text-lg leading-relaxed text-type-soft">
          {text}
        </p>
      ))}
      {list && (
        <ul className="mt-4 max-w-[68ch] list-disc space-y-3 pl-5 text-lg leading-relaxed text-type-soft marker:text-accent-700">
          {list.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}
      {after && (
        <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-type">{after}</p>
      )}
      {link && (
        <TextLink href={link.url} external className="mt-2">
          {link.label}
        </TextLink>
      )}
    </section>
  );
}
