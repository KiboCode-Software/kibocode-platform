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
      breadcrumb(page, service.title, content, {
        name: content.servicePage.crumb,
        key: 'servicios',
      }),
    );
  }

  if (page.type === 'services') {
    graph.push(
      itemList(page, content.services),
      breadcrumb(page, content.servicePage.crumb, content),
    );
  }

  if (page.type === 'calculator') {
    graph.push(webApplication(page), breadcrumb(page, content.calculatorContent.crumb, content));
  }

  if (page.type === 'guides') {
    graph.push(
      itemList(page, content.guides),
      breadcrumb(page, content.guidesPage.crumb, content),
    );
  }

  if (page.type === 'guide') {
    const guide = content.guides.find((item) => item.key === page.key);
    graph.push(
      article(page, guide),
      breadcrumb(page, guide.title, content, { name: content.guidesPage.crumb, key: 'guias' }),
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
    sameAs: [siteConfig.instagram.url, 'https://github.com/KiboCode-Software'],
    makesOffer: content.services.filter((service) => !service.parent).map((service) => ({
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

function webApplication(page) {
  return {
    '@type': 'WebApplication',
    '@id': `${absolute(page.path)}#calculadora`,
    name: page.title.split(' | ')[0],
    description: page.description,
    url: absolute(page.path),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    inLanguage: LANGUAGES[page.lang].htmlLang,
    provider: { '@id': ORGANIZATION },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

function article(page, guide) {
  return {
    '@type': 'Article',
    '@id': `${absolute(page.path)}#articulo`,
    headline: guide.title,
    description: page.description,
    image: absolute(page.image.url),
    inLanguage: LANGUAGES[page.lang].htmlLang,
    datePublished: contentUpdated,
    dateModified: contentUpdated,
    author: { '@id': ORGANIZATION },
    publisher: { '@id': ORGANIZATION },
    mainEntityOfPage: { '@id': `${absolute(page.path)}#pagina` },
  };
}

function itemList(page, items) {
  return {
    '@type': 'ItemList',
    '@id': `${absolute(page.path)}#lista`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      url: absolute(pathFor(item.key, page.lang)),
    })),
  };
}

/** `section` es la página intermedia, cuando la hay. */
function breadcrumb(page, name, content, section) {
  const trail = [{ name: content.uiContent.home, path: pathFor('home', page.lang) }];
  if (section) trail.push({ name: section.name, path: pathFor(section.key, page.lang) });
  trail.push({ name, path: page.path });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: step.name,
      item: absolute(step.path),
    })),
  };
}
