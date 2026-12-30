import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { Breadcrumb } from '../components/site/Breadcrumb.jsx';
import { ContactBand } from '../components/site/ContactBand.jsx';
import { GuideList } from '../components/site/GuideList.jsx';
import { Wrap } from '../components/site/Wrap.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';

/** Índice de las guías. */
export function GuidesPage() {
  const { guides, guidesPage } = useContent();

  return (
    <SiteLayout>
      <div className="bg-mist">
        <Wrap className="pb-14 pt-6 md:pb-20">
          <Breadcrumb current={guidesPage.crumb} />
          <h1 className="display mt-6 max-w-[20ch] text-4xl font-semibold leading-[1.1] text-type text-balance sm:text-5xl">
            {guidesPage.title}
          </h1>
          <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-type-soft">
            {guidesPage.subtitle}
          </p>
        </Wrap>
      </div>
      <Wrap className="py-16 md:py-20">
        <GuideList items={guides} heading="h2" />
      </Wrap>
      <ContactBand />
    </SiteLayout>
  );
}
