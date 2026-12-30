import { Wrap } from '../components/site/Wrap.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

/**
 * Garantías. Es el único bloque oscuro de la página: marca el punto en el que
 * se pasa de enseñar trabajo a decir qué se firma. La cumbre de la marca va de
 * fondo, muy tenue.
 */
export function GuaranteesSection() {
  const { id, title, subtitle, items } = useContent().guaranteesContent;

  return (
    <section
      id={id}
      className="relative scroll-mt-[72px] overflow-hidden bg-night py-20 text-white md:py-28"
    >
      <img
        src="/logo-mark.svg"
        alt=""
        width={900}
        height={900}
        loading="lazy"
        className="pointer-events-none absolute -left-64 -top-28 hidden h-[900px] w-[900px] max-w-none opacity-[0.09] lg:block"
      />
      <Wrap className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <div>
          <h2 className="display text-3xl font-semibold leading-tight text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-night-soft">{subtitle}</p>
        </div>

        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {items.map((item) => (
            <div key={item.title}>
              <dt className="text-lg font-semibold">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-night-soft">{item.text}</dd>
            </div>
          ))}
        </dl>
      </Wrap>
    </section>
  );
}
