import { Wrap } from '../components/site/Wrap.jsx';
import { Questions } from '../components/site/Questions.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

export function FaqSection() {
  const { id, title, items } = useContent().faqContent;

  return (
    <section id={id} className="scroll-mt-[72px] py-20 md:py-28">
      <Wrap className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <h2 className="display text-3xl font-semibold leading-tight text-type sm:text-4xl">
          {title}
        </h2>
        <Questions items={items} />
      </Wrap>
    </section>
  );
}
