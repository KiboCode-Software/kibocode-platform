import { Wrap } from '../components/site/Wrap.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

/** Proceso. Va numerado porque el orden importa: cada etapa abre la otra.
 *  Las tres comparten filas (subgrid) para que lo que se recibe quede a la par. */
export function MethodologySection() {
  const { id, title, subtitle, steps, deliverableLabel } = useContent().methodologyContent;

  return (
    <section id={id} className="scroll-mt-[72px] py-20 md:py-28">
      <Wrap>
        <h2 className="display text-3xl font-semibold text-type sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-[60ch] text-lg text-type-soft">{subtitle}</p>

        <ol className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-0">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-accent-700 pt-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
              <h3 className="display-tight text-xl font-semibold text-type">
                <span className="mr-2 text-accent-700">{index + 1}.</span>
                {step.title}
              </h3>
              <p className="mb-6 mt-3 leading-relaxed text-type-soft">{step.description}</p>
              <p className="leading-relaxed text-type">
                <strong className="block font-semibold">{deliverableLabel}</strong>
                {step.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}
