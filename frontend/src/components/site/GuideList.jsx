import { TextLink } from './TextLink.jsx';
import { pathFor } from '../../i18n/pages.js';
import { useContent, useLanguage } from '../../i18n/LanguageContext.jsx';

/** Lista de guías con su resumen. `heading` es el nivel de los títulos. */
export function GuideList({ items, heading: Heading = 'h3' }) {
  const { guidesPage } = useContent();
  const { language } = useLanguage();

  return (
    <div className="grid gap-x-16 border-t border-rule-strong md:grid-cols-2">
      {items.map((guide) => (
        <article key={guide.key} className="border-b border-rule py-7">
          <Heading className="text-xl font-semibold leading-snug text-type text-balance">
            {guide.title}
          </Heading>
          <p className="mt-2 max-w-[56ch] leading-relaxed text-type-soft">{guide.summary}</p>
          <TextLink href={pathFor(guide.key, language)}>
            {guidesPage.readMore}
            <span className="sr-only">: {guide.title}</span>
          </TextLink>
        </article>
      ))}
    </div>
  );
}
