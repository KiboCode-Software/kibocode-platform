import { whatsappUrl } from '../../config/site.config.js';
import { useContent } from '../../i18n/LanguageContext.jsx';

/**
 * WhatsApp siempre a mano en el celular. En escritorio no hace falta: el botón
 * de la cabecera ya está siempre a la vista.
 *
 * El verde es el oscuro de WhatsApp: con texto blanco da 7,7:1, mientras que
 * sobre el claro no se lee.
 */
export function WhatsAppButton({ message }) {
  const { uiContent } = useContent();

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener"
      className="whatsapp-flotante fixed bottom-4 right-4 z-30 inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#075e54] pl-4 pr-5 font-semibold text-white shadow-[0_10px_28px_-8px_rgb(27_16_41/0.6)] lg:hidden"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
        <path
          d="M4 20l1.2-4.200A8 8 0 1 1 8.3 19z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9.3 8.300c.5-.5 1-.4 1.3.2l.5 1.100c.2.4 0 .7-.5 1.2.5 1.1 1.4 2 2.5 2.5.5-.5.8-.7 1.2-.5l1.1.5c.6.3.7.8.2 1.3-1.6 1.6-7.9-4.7-6.3-6.300z"
          fill="currentColor"
        />
      </svg>
      {uiContent.whatsappCta}
      <span className="sr-only"> {uiContent.newTab}</span>
    </a>
  );
}
