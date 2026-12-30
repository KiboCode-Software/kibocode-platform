import { Wrap } from '../components/site/Wrap.jsx';
import { SiteButton } from '../components/site/SiteButton.jsx';
import { TextLink } from '../components/site/TextLink.jsx';
import { useContactForm } from '../hooks/useContactForm.js';
import { useContent, useLanguage } from '../i18n/LanguageContext.jsx';
import { scheduleUrl, siteConfig, whatsappUrl } from '../config/site.config.js';

/** Contacto: el formulario y, al lado, las vías directas para quien no lo quiera. */
export function ContactSection() {
  const { contactContent } = useContent();
  const { id, title, subtitle, fields, consent, submitLabel, successMessage, replyNote } =
    contactContent;
  const { config } = useLanguage();
  const { values, status, handleChange, handleSubmit } = useContactForm();

  return (
    <section id={id} className="scroll-mt-[72px] bg-mist py-20 md:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
        <div>
          <h2 className="display text-3xl font-semibold leading-tight text-type text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-type-soft">{subtitle}</p>
          <DirectContact />
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border border-rule bg-white p-6 sm:p-9"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              id="name"
              {...fields.name}
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
            />
            <Field
              id="company"
              {...fields.company}
              autoComplete="organization"
              value={values.company}
              onChange={handleChange}
            />
          </div>
          <Field
            as="textarea"
            id="message"
            rows={5}
            {...fields.message}
            value={values.message}
            onChange={handleChange}
          />

          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              checked={values.consent}
              onChange={handleChange}
              className="casilla relative mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-accent-700"
            />
            <label htmlFor="consent" className="cursor-pointer text-type-soft">
              {consent.label}{' '}
              <a
                href={config.routes.privacy}
                target="_blank"
                rel="noopener"
                className="font-semibold text-accent-700 underline underline-offset-4"
              >
                {consent.linkLabel}
              </a>
              .
            </label>
          </div>

          <SiteButton as="button" type="submit" className="w-full">
            {submitLabel}
          </SiteButton>
          <p role="status" className={status === 'success' ? 'font-semibold text-accent-700' : 'text-type-soft'}>
            {status === 'success' ? successMessage : replyNote}
          </p>
        </form>
      </Wrap>
    </section>
  );
}

function DirectContact() {
  const { preferenceForm, whatsappLabel, directMessage, emailLabel, scheduleLabel } =
    useContent().contactContent;
  const { language } = useLanguage();

  return (
    <div className="mt-10 border-t border-rule-strong pt-6">
      <h3 className="font-semibold text-type">{preferenceForm}</h3>
      <dl className="mt-2">
        <div className="flex items-center gap-3">
          <dt className="w-24 text-type-soft">{whatsappLabel}</dt>
          <dd>
            <TextLink external href={whatsappUrl(directMessage)}>
              {siteConfig.whatsapp.display}
            </TextLink>
          </dd>
        </div>
        <div className="flex items-center gap-3">
          <dt className="w-24 text-type-soft">{emailLabel}</dt>
          <dd>
            <TextLink href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</TextLink>
          </dd>
        </div>
      </dl>
      <SiteButton
        variant="outline"
        href={scheduleUrl(language)}
        target="_blank"
        rel="noopener"
        className="mt-5"
      >
        {scheduleLabel}
      </SiteButton>
    </div>
  );
}

function Field({ as: Tag = 'input', id, label, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold text-type">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        required
        className="w-full rounded-lg border border-field bg-white px-4 py-3 text-base text-type placeholder:text-type-faint focus:border-accent-700 focus:outline-2 focus:outline-accent-700"
        {...props}
      />
    </div>
  );
}
