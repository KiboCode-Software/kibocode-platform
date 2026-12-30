import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Breadcrumb } from '../components/site/Breadcrumb.jsx';
import { ContactBand } from '../components/site/ContactBand.jsx';
import { Shot } from '../components/site/Shot.jsx';
import { SiteButton } from '../components/site/SiteButton.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { pathFor } from '../i18n/pages.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/** Caso de un proyecto: qué problema había, qué construimos y cómo se ve. */
export function ProjectPage({ projectKey }) {
  const { projects, projectPage, projectsContent } = useContent();
  const { language, config } = useLanguage();
  const project = projects.find((item) => item.key === projectKey);
  const others = projects.filter((item) => item.key !== projectKey);
  const [cover, ...gallery] = project.shots;

  return (
    <SiteLayout topic={project.name}>
      <div className="bg-mist">
        <Wrap className="pb-14 pt-6 md:pb-20">
          <Breadcrumb
            section={projectPage.crumb}
            href={`${config.routes.home}#${projectsContent.id}`}
            current={project.name}
          />
          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <div>
              <h1 className="display text-4xl font-semibold leading-[1.1] text-type text-balance sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-2 text-lg text-type-soft">{project.category}</p>
              <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-type">
                {project.summary}
              </p>
            </div>
            {project.link && (
              <SiteButton
                href={project.link.url}
                target="_blank"
                rel="noopener"
                className="lg:justify-self-end"
              >
                {project.link.label}
              </SiteButton>
            )}
          </div>
          <Shot
            {...cover}
            priority
            sizes="(min-width: 1240px) 1176px, calc(100vw - 40px)"
            className="mt-12"
          />
          {project.shotNote && (
            <p className="mt-4 text-sm text-type-soft">{project.shotNote}</p>
          )}
        </Wrap>
      </div>

      <Wrap className="grid gap-14 py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
        <div className="space-y-14">
          <Story {...project.problem} />
          <Story {...project.solution} />
        </div>
        <aside className="h-fit border-t-2 border-accent-700 pt-6">
          <h2 className="text-lg font-semibold text-type">{projectPage.factsTitle}</h2>
          <dl className="mt-4 space-y-4">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-type-soft">{fact.label}</dt>
                <dd className="text-type">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Wrap>

      <section className="border-t border-rule py-20">
        <Wrap>
          <h2 className="display text-3xl font-semibold text-type">{projectPage.featuresTitle}</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature) => (
              <div key={feature.title}>
                <dt className="text-lg font-semibold text-type">{feature.title}</dt>
                <dd className="mt-2 leading-relaxed text-type-soft">{feature.text}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </section>

      <section className="bg-mist py-20">
        <Wrap>
          <h2 className="display text-3xl font-semibold text-type">{projectPage.galleryTitle}</h2>
          <div
            className={`mt-10 grid gap-8 ${gallery.length > 1 ? 'md:grid-cols-2 md:[&>:nth-child(3)]:col-span-2' : ''}`}
          >
            {gallery.map((shot) => (
              <Shot
                key={shot.file}
                {...shot}
                sizes="(min-width: 1240px) 1176px, calc(100vw - 40px)"
              />
            ))}
          </div>
        </Wrap>
      </section>

      <section className="py-20">
        <Wrap>
          <h2 className="display text-3xl font-semibold text-type">{projectPage.otherTitle}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {others.map((item) => (
              <article key={item.key}>
                <Shot {...item.shots[0]} sizes="(min-width: 768px) 580px, calc(100vw - 40px)" />
                <h3 className="mt-5 text-xl font-semibold text-type">{item.name}</h3>
                <p className="mt-1 text-type-soft">{item.category}</p>
                <TextLink href={pathFor(item.key, language)}>
                  {projectPage.readMore}
                  <span className="sr-only"> {item.name}</span>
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

function Story({ title, paragraphs }) {
  return (
    <section>
      <h2 className="display-tight text-2xl font-semibold leading-snug text-type text-balance sm:text-3xl">
        {title}
      </h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-5 max-w-[65ch] text-lg leading-relaxed text-type-soft">
          {paragraph}
        </p>
      ))}
    </section>
  );
}
