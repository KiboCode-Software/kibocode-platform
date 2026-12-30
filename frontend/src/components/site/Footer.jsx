import { Wrap } from './Wrap.jsx';
import { Logo } from '../ui/Logo.jsx';
import { siteConfig, whatsappUrl } from '../../config/site.config.js';
import { pathFor } from '../../i18n/pages.js';
import { useContent, useLanguage } from '../../i18n/LanguageContext.jsx';

/**
 * Pie de página. Enlaza todos los proyectos y servicios, y dice quién
 * responde por la empresa: es lo que busca quien aún está decidiendo.
 */
export function Footer() {
  const {
    footerContent,
    projects,
    services,
    guides,
    guidesPage,
    calculatorContent,
    contactContent,
    uiContent,
  } = useContent();
  const { language, config } = useLanguage();
  const { legal } = siteConfig;

  return (
    <footer className="border-t border-rule bg-mist">
      <Wrap className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.1fr]">
        <div>
          <Logo tone="light" size="lg" href={config.routes.home} homeLabel={uiContent.homeLabel} />
          <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-type-soft">
            {footerContent.tagline}
          </p>
        </div>

        <Column title={footerContent.projects}>
          {projects.map((project) => (
            <FooterLink key={project.key} href={pathFor(project.key, language)}>
              {project.name}
            </FooterLink>
          ))}
          <FooterLink href={pathFor('calculadora', language)}>{calculatorContent.crumb}</FooterLink>
          {guides.length > 0 && (
            <FooterLink href={pathFor('guias', language)}>{guidesPage.title}</FooterLink>
          )}
        </Column>

        <Column title={footerContent.services}>
          {services
            .filter((service) => !service.parent)
            .map((service) => (
            <FooterLink key={service.key} href={pathFor(service.key, language)}>
              {service.title}
            </FooterLink>
          ))}
          <FooterLink href={pathFor('servicios', language)}>{footerContent.allServices}</FooterLink>
        </Column>

        <Column title={footerContent.contact}>
          <FooterLink
            href={whatsappUrl(contactContent.directMessage)}
            target="_blank"
            rel="noopener"
          >
            {siteConfig.whatsapp.display}
          </FooterLink>
          <FooterLink href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </FooterLink>
          <FooterLink href={siteConfig.instagram.url} target="_blank" rel="noopener">
            Instagram: {siteConfig.instagram.display}
          </FooterLink>
        </Column>
      </Wrap>

      <Wrap className="flex flex-col gap-x-8 border-t border-rule pb-24 pt-5 text-sm text-type-soft sm:flex-row sm:items-center sm:justify-between lg:pb-5">
        <p className="py-2">
          © {siteConfig.name}. {footerContent.responsible}: {legal.ownerName}, {legal.country}.
        </p>
        <a
          href={config.routes.privacy}
          className="inline-flex min-h-[44px] items-center hover:text-accent-700 hover:underline"
        >
          {footerContent.privacy}
        </a>
      </Wrap>
    </footer>
  );
}

function Column({ title, children }) {
  return (
    <div>
      <h2 className="font-semibold text-type">{title}</h2>
      <ul className="mt-2">{children}</ul>
    </div>
  );
}

function FooterLink({ children, ...props }) {
  return (
    <li>
      <a
        className="inline-flex min-h-[44px] items-center text-[15px] text-type-soft transition-colors duration-200 hover:text-accent-700"
        {...props}
      >
        {children}
      </a>
    </li>
  );
}
