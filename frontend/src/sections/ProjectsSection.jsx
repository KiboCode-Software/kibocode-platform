import { Wrap } from '../components/site/Wrap.jsx';
import { Shot } from '../components/site/Shot.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { pathFor } from '../i18n/pages.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

/**
 * Proyectos: la prueba principal de la página, y por eso va antes que los
 * servicios. El primero ocupa todo el ancho; los demás, dos columnas.
 */
export function ProjectsSection() {
  const { projectsContent, projects } = useContent();
  const { id, title, subtitle } = projectsContent;
  const [featured, ...rest] = projects;

  return (
    <section id={id} className="scroll-mt-[72px] py-20 md:py-28">
      <Wrap>
        <h2 className="display text-3xl font-semibold text-type sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-[60ch] text-lg text-type-soft">{subtitle}</p>

        <article className="mt-12 grid items-center gap-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-14">
          {/* La portada ya enseña el panel: aquí va otra pantalla. */}
          <Shot {...featured.shots[1]} sizes="(min-width: 1024px) 750px, calc(100vw - 40px)" />
          <ProjectText project={featured} />
        </article>

        <div className="mt-16 grid gap-x-10 gap-y-16 md:mt-20 md:grid-cols-2">
          {rest.map((project) => (
            <article key={project.key} className="flex flex-col gap-7">
              <Shot
                {...project.shots[0]}
                sizes="(min-width: 768px) 580px, calc(100vw - 40px)"
              />
              <ProjectText project={project} />
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

function ProjectText({ project }) {
  const { projectPage } = useContent();
  const { language } = useLanguage();

  return (
    <div>
      <h3 className="display-tight text-2xl font-semibold text-type">{project.name}</h3>
      <p className="mt-1 text-type-soft">{project.category}</p>
      <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-type">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-x-7">
        <TextLink href={pathFor(project.key, language)}>
          {projectPage.readMore}
          <span className="sr-only"> {project.name}</span>
        </TextLink>
        {project.link && (
          <TextLink external href={project.link.url}>
            {project.link.label}
          </TextLink>
        )}
      </div>
    </div>
  );
}
