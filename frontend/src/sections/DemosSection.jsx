import { Shot } from '../components/site/Shot.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

/**
 * Demostraciones de negocios inventados. Van aparte de los proyectos para que
 * nadie las confunda con clientes, y cada una repite que es una demostración.
 */
export function DemosSection() {
  const { demosContent, demos } = useContent();
  const { id, title, subtitle } = demosContent;
  const [featured, ...rest] = demos;

  return (
    <section id={id} className="scroll-mt-[72px] border-t border-rule py-20 md:py-28">
      <Wrap>
        <h2 className="display text-3xl font-semibold text-type sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-[60ch] text-lg text-type-soft">{subtitle}</p>

        <article className="mt-12 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-14">
          <Shot
            {...featured.shot}
            sizes="(min-width: 1024px) 750px, calc(100vw - 40px)"
            className="lg:order-last"
          />
          <DemoText demo={featured} />
        </article>

        <div className="mt-16 grid gap-x-10 gap-y-16 md:mt-20 md:grid-cols-2">
          {rest.map((demo) => (
            <article key={demo.key} className="flex flex-col gap-7">
              <Shot {...demo.shot} sizes="(min-width: 768px) 580px, calc(100vw - 40px)" />
              <DemoText demo={demo} />
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

function DemoText({ demo }) {
  const { label } = useContent().demosContent;

  return (
    <div>
      <h3 className="display-tight text-2xl font-semibold text-type">{demo.name}</h3>
      <p className="mt-1 text-type-soft">
        <strong className="font-semibold text-accent-700">{label}.</strong> {demo.category}
      </p>
      <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-type">{demo.summary}</p>
      <div className="mt-4 flex flex-wrap gap-x-7">
        {demo.links.map((link) => (
          <TextLink key={link.url} external href={link.url}>
            {link.label}
            <span className="sr-only"> {demo.name}</span>
          </TextLink>
        ))}
      </div>
    </div>
  );
}
