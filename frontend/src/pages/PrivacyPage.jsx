import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

export function PrivacyPage() {
  const { title, subtitle, intro, lastUpdated, blocks } = useContent().privacyContent;

  return (
    <SiteLayout>
      <Wrap className="py-16 md:py-24">
        <article className="max-w-[68ch]">
          <h1 className="display text-4xl font-semibold leading-[1.1] text-type sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-lg text-type-soft">{subtitle}</p>
          <p className="mt-1 text-type-soft">{lastUpdated}</p>
          <p className="mt-10 text-lg leading-relaxed text-type">{intro}</p>

          {blocks.map((block) => (
            <section key={block.heading} className="mt-10 border-t border-rule pt-8">
              <h2 className="display-tight text-xl font-semibold text-type">{block.heading}</h2>
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-type-soft">
                  {paragraph}
                </p>
              ))}
              {block.list && (
                <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent-700">
                  {block.list.map((item) => (
                    <li key={item} className="leading-relaxed text-type-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </Wrap>
    </SiteLayout>
  );
}
