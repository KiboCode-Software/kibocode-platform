/**
 * Datos de SEO en un solo lugar.
 *
 * Se consumen en tiempo de compilación desde `vite.config.js`, que los
 * inyecta como etiquetas meta dentro de `index.html`. Al quedar en
 * el HTML estático, los ven todos los rastreadores — incluidos los de redes
 * sociales y buscadores que no ejecutan JavaScript.
 */

import { getContent } from '../content/index.js';
import { PAGES } from '../i18n/pages.js';

/**
 * Dominio definitivo. Debe coincidir exactamente con el de producción,
 * incluido el prefijo `www` o su ausencia: una URL canónica que no coincida
 * divide la autoridad entre dos direcciones.
 * Hoy Vercel redirige `kibocode.lat` a `www`, así que la canónica lleva `www`.
 * Se puede sobrescribir con VITE_SITE_URL al compilar.
 */
export const siteUrl = (process.env.VITE_SITE_URL || 'https://www.kibocode.lat').replace(
  /\/+$/,
  '',
);

/** Última vez que cambió el contenido público. Va al sitemap: Google solo
 *  hace caso de `lastmod` si es cierto, así que no se usa la fecha del build. */
export const contentUpdated = '2026-12-30';

/* Título y descripción de las páginas que no son un caso ni un servicio;
   esos los llevan en su propio contenido. El título es lo que más pesa, y
   la descripción se corta hacia los 155 caracteres. */
const META = {
  home: {
    es: {
      title: 'Software a medida y automatización para empresas | KiboCode',
      description:
        'Software a medida, páginas web, apps, chatbots y automatización para empresas. Equipo en Colombia, cotización cerrada y código 100% tuyo.',
    },
    en: {
      title: 'Custom software and automation for companies | KiboCode',
      description:
        'Custom software, websites, apps, chatbots and automation for companies. Remote team in Colombia, fixed quote and code that is 100% yours.',
    },
  },
  privacy: {
    es: {
      title: 'Aviso de Privacidad | KiboCode',
      description:
        'Cómo trata KiboCode tus datos personales conforme a la Ley 1581 de 2012: qué recolectamos, para qué, cuánto tiempo y cómo ejercer tus derechos.',
    },
    en: {
      title: 'Privacy Notice | KiboCode',
      description:
        'How KiboCode processes your personal data under Colombian Law 1581 of 2012: what we collect, why, for how long and how to exercise your rights.',
    },
  },
};

const OG_SIZE = { width: 1200, height: 630 };

function describe(page, language) {
  const content = getContent(language);

  if (page.type === 'project') {
    const project = content.projects.find((item) => item.key === page.key);
    return {
      ...project.seo,
      image: { ...OG_SIZE, url: `/og/${page.key}.jpg`, alt: project.shots[0].alt },
      shots: project.shots,
    };
  }

  if (page.type === 'service' || page.type === 'guide') {
    const item = [...content.services, ...content.guides].find(({ key }) => key === page.key);
    // Una guía comparte la imagen de su servicio.
    return {
      ...item.seo,
      image: { ...OG_SIZE, url: `/og/servicio-${item.service ?? item.key}.jpg`, alt: item.title },
    };
  }

  const meta =
    {
      services: content.servicesPage,
      guides: content.guidesPage,
      calculator: content.calculatorContent,
    }[page.type]?.seo ??
    META[page.key][language];

  return {
    ...meta,
    image: { ...OG_SIZE, url: `/og/kibocode-${language}.jpg`, alt: content.heroContent.title },
  };
}

export const seo = {
  siteName: 'KiboCode',

  /* Zona de servicio: sin límite geográfico. El domicilio en Colombia se
     declara aparte, en la dirección de la organización. */
  areaServed: 'Worldwide',

  /** Una entrada por página e idioma, sacada del mapa de rutas. */
  pages: PAGES.flatMap((page) =>
    Object.entries(page.paths).map(([language, path]) => ({
      key: page.key,
      type: page.type,
      lang: language,
      path,
      ...describe(page, language),
    })),
  ),

  /* Aquí no va `/plataforma`: lleva `noindex`, y para que un buscador lo lea
     tiene que poder abrir la página. */
  disallow: ['/api/', '/admin/'],
};
