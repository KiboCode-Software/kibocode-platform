import { useEffect, useState } from 'react';

import { Wrap } from './Wrap.jsx';
import { SiteButton } from './SiteButton.jsx';
import { Logo } from '../ui/Logo.jsx';
import { LanguageSwitcher } from '../ui/LanguageSwitcher.jsx';
import { whatsappUrl } from '../../config/site.config.js';
import { useContent, useLanguage } from '../../i18n/LanguageContext.jsx';

export function Navbar({ contact }) {
  const [open, setOpen] = useState(false);
  const { navLinks, uiContent, contactContent } = useContent();
  const { config, path } = useLanguage();

  // En la portada las anclas son locales; en el resto llevan a la portada.
  const { home } = config.routes;
  const to = (anchor) => (path === home ? anchor : `${home}${anchor}`);
  const cta = contact
    ? {
        label: contact.label,
        link: { href: whatsappUrl(contact.message), target: '_blank', rel: 'noopener' },
      }
    : { label: uiContent.cta, link: { href: to(`#${contactContent.id}`) } };

  // Bloquea el scroll del fondo mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Cierra el menú con Escape o si la pantalla crece hasta escritorio
  useEffect(() => {
    if (!open) return undefined;
    const query = window.matchMedia('(min-width: 1024px)');
    const onResize = (event) => event.matches && setOpen(false);
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    query.addEventListener('change', onResize);
    document.addEventListener('keydown', onKey);
    return () => {
      query.removeEventListener('change', onResize);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-white">
      <Wrap className="flex h-[72px] items-center justify-between gap-6">
        <Logo tone="light" size="lg" href={home} homeLabel={uiContent.homeLabel} className="py-3" />

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={to(link.href)}
              className="inline-flex min-h-[44px] items-center text-[15px] text-type-soft transition-colors duration-200 hover:text-accent-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:gap-4">
          <LanguageSwitcher />
          <div className="hidden lg:block">
            <SiteButton size="sm" {...cta.link}>
              {cta.label}
            </SiteButton>
          </div>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? uiContent.menuClose : uiContent.menuOpen}
            className="-mr-3 flex h-12 w-12 items-center justify-center text-type lg:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
              <path
                d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 7h18M3 12h18M3 17h18'}
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </Wrap>

      <div
        id="menu-movil"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-rule bg-white lg:hidden"
      >
        <Wrap as="nav" className="flex flex-col pb-6 pt-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={to(link.href)}
              onClick={() => setOpen(false)}
              className="flex min-h-[56px] items-center border-b border-rule text-lg text-type"
            >
              {link.label}
            </a>
          ))}
          <SiteButton {...cta.link} onClick={() => setOpen(false)} className="mt-6">
            {cta.label}
          </SiteButton>
        </Wrap>
      </div>
    </header>
  );
}
