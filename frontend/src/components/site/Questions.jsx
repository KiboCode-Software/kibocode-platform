/** Preguntas desplegables. `<details>` nativo: funciona sin JavaScript. */
export function Questions({ items }) {
  return (
    <div className="border-t border-rule-strong">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-rule-strong">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-type transition-colors duration-200 hover:text-accent-700">
            {item.question}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
            >
              <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" />
            </svg>
          </summary>
          <p className="max-w-[65ch] pb-7 leading-relaxed text-type-soft">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
