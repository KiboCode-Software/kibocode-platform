import { useState } from 'react';

import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Breadcrumb } from '../components/site/Breadcrumb.jsx';
import { ContactBand } from '../components/site/ContactBand.jsx';
import { SiteButton } from '../components/site/SiteButton.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { whatsappUrl } from '../config/site.config.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';

const WEEKS = 48;
const HOURS_PER_DAY = 8;
const CURRENCY = { es: 'COP', en: 'USD' };

/** Límites de cada campo: más allá, seguro que es un error al teclear. */
const LIMITS = { people: 10000, hours: 80, rate: 100000000 };

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);

function read(value, limit) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.min(number, limit) : 0;
}

/** Calculadora de horas al año que consume una tarea manual. */
export function CalculatorPage() {
  const { calculatorContent: content } = useContent();
  const { language } = useLanguage();
  const [values, setValues] = useState({ people: '2', hours: '5', rate: '' });

  const people = read(values.people, LIMITS.people);
  const hours = read(values.hours, LIMITS.hours);
  const rate = read(values.rate, LIMITS.rate);
  const year = people * hours * WEEKS;

  const format = (number, options) =>
    number.toLocaleString(content.locale, { maximumFractionDigits: 0, ...options });
  const money = (number) => format(number, { style: 'currency', currency: CURRENCY[language] });

  const field = (key, props) => ({
    id: key,
    ...content.fields[key],
    value: values[key],
    onChange: (event) => setValues((prev) => ({ ...prev, [key]: event.target.value })),
    max: LIMITS[key],
    ...props,
  });

  return (
    <SiteLayout floatingButton={false}>
      <div className="bg-mist">
        <Wrap className="pb-16 pt-6 md:pb-24">
          <Breadcrumb current={content.crumb} />
          <h1 className="display mt-6 max-w-[20ch] text-4xl font-semibold leading-[1.1] text-type text-balance sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-type-soft">
            {content.subtitle}
          </p>

          <div className="mt-12 grid overflow-hidden rounded-xl border border-rule lg:grid-cols-2">
            <form onSubmit={(event) => event.preventDefault()} className="space-y-6 bg-white p-6 sm:p-9">
              <h2 className="text-xl font-semibold text-type">{content.formTitle}</h2>
              <NumberField {...field('people', { inputMode: 'numeric', step: 1 })} />
              <NumberField {...field('hours', { inputMode: 'decimal', step: 'any' })} />
              <NumberField {...field('rate', { inputMode: 'numeric', step: 'any' })} />
            </form>

            <div className="flex flex-col bg-night p-6 text-white sm:p-9">
              <div aria-live="polite">
                <h2 className="text-xl font-semibold">{content.resultTitle}</h2>
                {year > 0 ? (
                  <>
                    <p className="display mt-3 text-5xl font-semibold tabular-nums text-accent-300 sm:text-6xl">
                      {format(year)} <span className="text-2xl">{content.hoursUnit}</span>
                    </p>
                    <ul className="mt-6 space-y-3 text-lg leading-relaxed">
                      <li>{fill(content.monthly, { hours: format(year / 12) })}</li>
                      <li>{fill(content.days, { days: format(year / HOURS_PER_DAY) })}</li>
                      <li>
                        {rate > 0
                          ? fill(content.cost, { cost: money(year * rate) })
                          : content.noCost}
                      </li>
                    </ul>
                  </>
                ) : (
                  <p className="mt-3 text-lg text-night-soft">{content.empty}</p>
                )}
              </div>
              {year > 0 && (
                <SiteButton
                  variant="light"
                  href={whatsappUrl(
                    fill(content.message, {
                      people: format(people),
                      hours: format(hours, { maximumFractionDigits: 1 }),
                      year: format(year),
                    }),
                  )}
                  target="_blank"
                  rel="noopener"
                  className="mt-8 self-start"
                >
                  {content.cta}
                </SiteButton>
              )}
              <p className="mt-8 text-sm leading-relaxed text-night-soft lg:mt-auto lg:pt-8">
                {content.assumption} {content.privacy}
              </p>
            </div>
          </div>
        </Wrap>
      </div>

      <Wrap className="py-20">
        <h2 className="display text-3xl font-semibold text-type">{content.next.title}</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {content.next.items.map((item) => (
            <div key={item.title}>
              <h3 className="text-xl font-semibold text-type text-balance">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-type-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </Wrap>

      <ContactBand />
    </SiteLayout>
  );
}

function NumberField({ id, label, hint, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold text-type">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min="0"
        aria-describedby={hint && `${id}-hint`}
        className="w-full rounded-lg border border-field bg-white px-4 py-3 text-lg tabular-nums text-type focus:border-accent-700 focus:outline-2 focus:outline-accent-700"
        {...props}
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm leading-relaxed text-type-soft">
          {hint}
        </p>
      )}
    </div>
  );
}
