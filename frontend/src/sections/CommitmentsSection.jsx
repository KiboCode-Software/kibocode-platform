import { Wrap } from '../components/site/Wrap.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

/** Los cuatro compromisos que resuelven las dudas antes de seguir leyendo. */
export function CommitmentsSection() {
  const { commitments } = useContent();

  return (
    <section className="border-y border-rule">
      <Wrap>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item) => (
            <li
              key={item.title}
              className="border-b border-rule py-6 last:border-b-0 sm:pr-8 lg:border-b-0 lg:py-9"
            >
              <p className="text-lg font-semibold text-type">{item.title}</p>
              <p className="mt-1 text-type-soft">{item.text}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
