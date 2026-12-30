/**
 * Visitas y contactos, con Vercel Web Analytics.
 *
 * No usa cookies ni identifica al visitante. Hay que activarlo en el panel de
 * Vercel (proyecto → Analytics); el script lo sirve el propio dominio.
 */
const PRODUCTION = /(^|\.)kibocode\.lat$/;

/* Enlaces que cuentan como contacto y el nombre con que aparecen en el panel. */
const CONTACTS = [
  ['https://wa.me/', 'clic-whatsapp'],
  ['https://cal.com/', 'clic-llamada'],
  ['mailto:', 'clic-correo'],
];

let started = false;

/** Solo mide el sitio real: ni desarrollo ni las vistas previas de Vercel. */
export function startVisits() {
  if (started || !PRODUCTION.test(window.location.hostname)) return;
  started = true;

  window.va =
    window.va ||
    ((...args) => {
      (window.vaq = window.vaq || []).push(args);
    });

  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  document.head.appendChild(script);

  document.addEventListener('click', (event) => {
    const href = event.target.closest?.('a[href]')?.getAttribute('href') ?? '';
    const contact = CONTACTS.find(([prefix]) => href.startsWith(prefix));
    if (contact) trackContact(contact[1]);
  });
}

/**
 * Apunta un contacto como si fuera una página vista: `/clic-whatsapp/servicios/…`.
 * Los eventos propios de Vercel son del plan de pago; así se cuentan en el
 * gratuito y además se ve desde qué página escribieron.
 */
export function trackContact(name) {
  if (!started) return;
  const page = window.location.pathname.replace(/\/$/, '');
  window.va('pageview', { path: `/${name}${page || '/inicio'}` });
}
