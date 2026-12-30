/**
 * Mapa de páginas públicas: qué es cada una y su dirección en cada idioma.
 *
 * Es la única lista de rutas del sitio. La usan el router, el selector de
 * idioma, el pre-renderizado, el sitemap y los `hreflang`: añadir una página
 * aquí (y su contenido) basta para que aparezca en todos ellos.
 */
export const PAGES = [
  { key: 'home', type: 'home', paths: { es: '/', en: '/en' } },

  {
    key: 'divinity',
    type: 'project',
    paths: { es: '/proyectos/divinity', en: '/en/projects/divinity' },
  },
  {
    key: 'nucleo',
    type: 'project',
    paths: { es: '/proyectos/nucleo', en: '/en/projects/nucleo' },
  },
  {
    key: 'simulador',
    type: 'project',
    paths: {
      es: '/proyectos/simulador-psicologia',
      en: '/en/projects/psychology-simulator',
    },
  },

  {
    key: 'medida',
    type: 'service',
    paths: {
      es: '/servicios/desarrollo-de-software-a-medida',
      en: '/en/services/custom-software-development',
    },
  },
  {
    key: 'web',
    type: 'service',
    paths: {
      es: '/servicios/paginas-web-y-tiendas-en-linea',
      en: '/en/services/websites-and-online-stores',
    },
  },
  {
    key: 'apps',
    type: 'service',
    paths: {
      es: '/servicios/aplicaciones-android-y-escritorio',
      en: '/en/services/android-and-desktop-apps',
    },
  },
  {
    key: 'chatbots',
    type: 'service',
    paths: {
      es: '/servicios/chatbots-y-asistentes-ia',
      en: '/en/services/ai-chatbots-and-assistants',
    },
  },
  {
    key: 'automatizacion',
    type: 'service',
    paths: {
      es: '/servicios/automatizacion-de-procesos',
      en: '/en/services/process-automation',
    },
  },
  {
    key: 'gestion',
    type: 'service',
    paths: {
      es: '/servicios/sistemas-de-gestion',
      en: '/en/services/management-systems',
    },
  },

  {
    key: 'mantenimiento',
    type: 'service',
    paths: {
      es: '/servicios/mantenimiento-de-computadores-pereira-dosquebradas',
      en: '/en/services/computer-maintenance-pereira-dosquebradas',
    },
  },
  {
    key: 'soporte',
    type: 'service',
    paths: {
      es: '/servicios/soporte-tecnico-empresas-pereira-dosquebradas',
      en: '/en/services/it-support-pereira-dosquebradas',
    },
  },

  { key: 'privacy', type: 'privacy', paths: { es: '/privacidad', en: '/en/privacy' } },
];

const byKey = Object.fromEntries(PAGES.map((page) => [page.key, page]));

/** Dirección de una página en un idioma. */
export const pathFor = (key, language) => byKey[key].paths[language];

/** Página e idioma de una dirección, o null si no existe. */
export function resolvePath(pathname) {
  for (const page of PAGES) {
    for (const [language, path] of Object.entries(page.paths)) {
      if (path === pathname) return { ...page, language };
    }
  }
  return null;
}
