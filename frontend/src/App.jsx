import { Suspense, lazy } from 'react';

import { useRoute } from './hooks/useRoute.js';
import { Analytics } from './components/Analytics.jsx';
import { LandingPage } from './pages/LandingPage.jsx';
import { PrivacyPage } from './pages/PrivacyPage.jsx';
import { ProjectPage } from './pages/ProjectPage.jsx';
import { ServicePage } from './pages/ServicePage.jsx';
import { CalculatorPage } from './pages/CalculatorPage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';
import { GuidePage } from './pages/GuidePage.jsx';
import { GuidesPage } from './pages/GuidesPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';
import { routes } from './config/site.config.js';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { languageFromPath } from './i18n/languages.js';
import { resolvePath } from './i18n/pages.js';

// Aparte para que quien visita el sitio no descargue la plataforma interna.
const PlatformPage = lazy(() =>
  import('./pages/PlatformPage.jsx').then((module) => ({ default: module.PlatformPage })),
);

export default function App({ initialPath, content }) {
  const path = useRoute(initialPath);

  // La plataforma interna no se traduce ni se mide: es una herramienta de
  // trabajo del equipo, no una página pública.
  if (path === routes.platform) {
    return (
      <div className="plataforma">
        <Suspense fallback={null}>
          <PlatformPage />
        </Suspense>
      </div>
    );
  }

  return (
    <LanguageProvider language={languageFromPath(path)} path={path} content={content}>
      <Analytics />
      <Page page={resolvePath(path)} />
    </LanguageProvider>
  );
}

function Page({ page }) {
  switch (page?.type) {
    case 'home':
      return <LandingPage />;
    case 'project':
      return <ProjectPage projectKey={page.key} />;
    case 'service':
      return <ServicePage serviceKey={page.key} />;
    case 'services':
      return <ServicesPage />;
    case 'calculator':
      return <CalculatorPage />;
    case 'guides':
      return <GuidesPage />;
    case 'guide':
      return <GuidePage guideKey={page.key} />;
    case 'privacy':
      return <PrivacyPage />;
    default:
      return <NotFoundPage />;
  }
}
