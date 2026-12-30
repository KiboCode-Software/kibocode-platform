import { useContent } from '../../i18n/LanguageContext.jsx';

/** Enlace de texto con zona pulsable de 44 px. Avisa si abre otra pestaña. */
export function TextLink({ external = false, className = '', children, ...props }) {
  const { uiContent } = useContent();

  return (
    <a
      className={`inline-flex min-h-[44px] items-center font-semibold text-accent-700 underline decoration-accent-700/30 decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-accent-700 ${className}`}
      {...(external && { target: '_blank', rel: 'noopener' })}
      {...props}
    >
      {children}
      {external && <span className="sr-only"> {uiContent.newTab}</span>}
    </a>
  );
}
