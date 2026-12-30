import { getContent } from '../content/index.js';
import { LANGUAGES } from '../i18n/languages.js';
import { pathFor } from '../i18n/pages.js';
import { siteConfig } from './site.config.js';
import { contentUpdated, seo, siteUrl } from './seo.config.js';

/**
 * Datos estructurados (JSON-LD) de cada página, en su idioma.
 *
 * Es lo que convierte "una página con texto" en "una empresa que hace X, en
 * Y lugar, con estos proyectos". Se generan desde el mismo contenido que ve
 * el visitante, así que no se pueden desincronizar.
 */
const ORGANIZATION = `${siteUrl}/#organizacion`;
const WEBSITE = `${siteUrl}/#sitio`;

const absolute = (path) => `${siteUrl}${path}`;

export function buildStructuredData(page) {
  const content = getContent(page.lang);
  const graph = [organization(content), website(), webPage(page)];

  if (page.type === 'home') graph.push(faq(page, content.faqContent.items));

  if (page.type === 'service') {
    const service = content.services.find((item) => item.key === page.key);
    graph.push(
      serviceNode(page, service),
      faq(page, service.questions),
      breadcrumb(page, service.title, content),
    );
  }

  if (page.type === 'project') {
    const project = content.projects.find((item) => item.key === page.key);
    graph.push(softwareNode(page, project), breadcrumb(page, project.name, content));
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function organization(content) {
  return {
    '@type': 'ProfessionalService',
    '@id': ORGANIZATION,
    name: seo.siteName,
    alternateName: 'KiboCode Software',
    description: content.heroContent.subtitle,
    url: absolute('/'),
    logo: absolute('/logo.png'),
    image: absolute('/og/kibocode-es.jpg'),
    email: siteConfig.contactEmail,
    telephone: siteConfig.whatsapp.display,
    founder: { '@type': 'Person', name: siteConfig.legal.ownerName },
    /* El domicilio da credibilidad de empresa real; `areaServed` es a quién
       le vendemos, y eso no tiene fronteras. Son cosas distintas. */
    address: { '@type': 'PostalAddress', addressCountry: 'CO' },
    areaServed: seo.areaServed,
    knowsLanguage: ['es', 'en'],
    makesOffer: content.services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.summary,
        areaServed: areaOf(service),
      },
    })),
  };
}

/** Zona de un servicio: sus ciudades si es presencial; si no, cualquiera. */
function areaOf(service) {
  if (!service.cities) return seo.areaServed;
  return service.cities.map((name) => ({
    '@type': 'City',
    name,
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Risaralda, Colombia' },
  }));
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE,
    url: absolute('/'),
    name: seo.siteName,
    inLanguage: ['es', 'en'],
    publisher: { '@id': ORGANIZATION },
  };
}

function webPage(page) {
  return {
    '@type': 'WebPage',
    '@id': `${absolute(page.path)}#pagina`,
    url: absolute(page.path),
    name: page.title,
    description: page.description,
    inLanguage: LANGUAGES[page.lang].htmlLang,
    dateModified: contentUpdated,
    isPartOf: { '@id': WEBSITE },
    about: { '@id': ORGANIZATION },
    primaryImageOfPage: { '@type': 'ImageObject', url: absolute(page.image.url) },
  };
}

function serviceNode(page, service) {
  return {
    '@type': 'Service',
    '@id': `${absolute(page.path)}#servicio`,
    name: service.title,
    serviceType: service.title,
    description: service.lead,
    url: absolute(page.path),
    provider: { '@id': ORGANIZATION },
    areaServed: areaOf(service),
  };
}

function softwareNode(page, project) {
  const { type, category, os, free } = project.schema;
  return {
    '@type': type,
    '@id': `${absolute(page.path)}#proyecto`,
    name: project.name,
    description: project.summary,
    url: project.link?.url ?? absolute(page.path),
    applicationCategory: category,
    operatingSystem: os,
    creator: { '@id': ORGANIZATION },
    screenshot: project.shots.map((shot) => absolute(`/proyectos/${shot.file}-1600.webp`)),
    ...(free && { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }),
  };
}

function faq(page, items) {
  return {
    '@type': 'FAQPage',
    '@id': `${absolute(page.path)}#preguntas`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function breadcrumb(page, name, content) {
  const home = absolute(pathFor('home', page.lang));
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: content.uiContent.home, item: home },
      { '@type': 'ListItem', position: 2, name, item: absolute(page.path) },
    ],
  };
}
