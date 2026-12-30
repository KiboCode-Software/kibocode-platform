import { Wrap } from '../components/site/Wrap.jsx';
import { SiteButton } from '../components/site/SiteButton.jsx';
import { Shot } from '../components/site/Shot.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

/**
 * Portada. Sin animación de entrada: el titular y la captura son lo primero
 * que se pinta, y de eso dependen tanto la primera impresión como la métrica
 * de carga que mira Google.
 *
 * La captura se sale por la derecha en pantallas grandes para enseñar el
 * producto a un tamaño en el que se pueda leer.
 */
export function HeroSection() {
  const { heroContent, projects, contactContent } = useContent();
  const { title, subtitle, primaryCta, secondaryCta, shotCaption } = heroContent;
  const shot = projects[0].shots[0];

  return (
    <section className="overflow-hidden bg-mist">
      <Wrap className="grid items-center gap-12 pb-14 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-14 lg:py-20">
        <div>
          <h1 className="display text-[2.35rem] font-semibold leading-[1.08] text-type text-balance sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-type-soft">{subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <SiteButton href={`#${contactContent.id}`}>{primaryCta}</SiteButton>
            <SiteButton variant="outline" href={secondaryCta.href}>
              {secondaryCta.label}
            </SiteButton>
          </div>
        </div>

        <figure className="lg:-mr-40 xl:-mr-56">
          <Shot
            {...shot}
            priority
            sizes="(min-width: 1024px) 860px, calc(100vw - 40px)"
            className="shadow-[0_30px_70px_-30px_rgb(27_16_41/0.45)]"
          />
          <figcaption className="mt-4 text-sm text-type-soft">{shotCaption}</figcaption>
        </figure>
      </Wrap>
    </section>
  );
}
