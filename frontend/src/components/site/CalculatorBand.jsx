import { TextLink } from './TextLink.jsx';
import { Wrap } from './Wrap.jsx';
import { pathFor } from '../../i18n/pages.js';
import { useContent, useLanguage } from '../../i18n/LanguageContext.jsx';

/** Invitación a la calculadora, para quien aún no sabe si tiene un problema. */
export function CalculatorBand() {
  const { band } = useContent().calculatorContent;
  const { language } = useLanguage();

  return (
    <section className="border-t border-rule bg-white">
      <Wrap className="flex flex-col gap-3 py-12 md:flex-row md:items-center md:justify-between md:gap-12">
        <div>
          <h2 className="display-tight text-2xl font-semibold leading-snug text-type text-balance">
            {band.title}
          </h2>
          <p className="mt-2 text-lg text-type-soft">{band.text}</p>
        </div>
        <TextLink href={pathFor('calculadora', language)} className="shrink-0">
          {band.link}
        </TextLink>
      </Wrap>
    </section>
  );
}
