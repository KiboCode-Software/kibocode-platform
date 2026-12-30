/**
 * English copy for the landing page.
 *
 * Adapted, not translated word for word. What is kept identical is the
 * structure and every factual claim.
 */
export { projects, projectPage } from './projects.content.js';
export { calculatorContent } from './calculator.content.js';
export { services, servicePage, servicesPage } from './services.content.js';

/* Las guías son solo en español (ver ../guides.content.js). */
export const guides = [];

export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Guarantees', href: '#guarantees' },
  { label: 'Questions', href: '#questions' },
];

export const uiContent = {
  cta: 'Book a free assessment',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  homeLabel: 'home',
  skip: 'Skip to content',
  newTab: '(opens in a new tab)',
  whatsappCta: 'WhatsApp',
  whatsappTopic: 'Hi KiboCode, I am looking at “{topic}” on your website and would like to ask: ',
  breadcrumb: 'Breadcrumb',
  home: 'Home',
};

/* Offered to visitors who arrive in the other language, written in theirs. */
export const languageHint = {
  text: 'This page is also available in English.',
  action: 'View in English',
  dismiss: 'Close',
};

export const footerContent = {
  tagline: 'Custom software for companies. Based in Colombia, working remotely with any country.',
  projects: 'Projects',
  services: 'Services',
  allServices: 'All services',
  contact: 'Contact',
  privacy: 'Privacy Notice',
  responsible: 'Responsible',
};

export const heroContent = {
  title: 'Custom software so your company can stop working by hand',
  subtitle:
    'We study how your business runs and build the system it is missing. You talk directly to the person who codes it, and the code is yours.',
  primaryCta: 'Book a free assessment',
  secondaryCta: { label: 'See projects', href: '#projects' },
  shotCaption: 'Divinity, our platform for gyms. Demo data.',
};

export const commitments = [
  { title: 'Fixed quote', text: 'You know the price before we start.' },
  { title: 'Progress every week', text: 'You see the system running, not reports.' },
  { title: 'Code 100% yours', text: 'No licence fees to use your own system.' },
  { title: 'Reply within 24 business hours', text: 'From whoever builds it, no middlemen.' },
];

export const projectsContent = {
  id: 'projects',
  title: 'What we have built',
  subtitle: 'Our own products, from start to finish. Two of them you can try right now.',
};

export const servicesContent = {
  id: 'services',
  title: 'How we can help',
  subtitle: 'From the system that runs your business to the computer you use it on.',
};

export const methodologyContent = {
  id: 'process',
  title: 'How we work',
  subtitle: 'Three stages. Each one gives you something concrete to review.',
  deliverableLabel: 'You get',
  steps: [
    {
      title: 'Assessment and proposal',
      description:
        'We go over where time is lost and where errors appear. The system design comes out of that.',
      deliverable: 'A process map, a technical proposal and a fixed quote.',
    },
    {
      title: 'Development in stages',
      description:
        'We build in parts and test them with real cases from your operation. If something does not fit, it gets fixed in time.',
      deliverable: 'Working progress every week.',
    },
    {
      title: 'Launch and support',
      description:
        'We put the system live, train your team and fix any errors that appear during the agreed period, at no cost.',
      deliverable: 'Source code, access, documentation and a signed handover.',
    },
  ],
};

export const guaranteesContent = {
  id: 'guarantees',
  title: 'What protects you, in writing',
  subtitle:
    'Hiring software developers is scary when you do not know what you will get. So we sign it before we start.',
  items: [
    {
      title: 'A contract with scope and price',
      text: 'What gets built, what is left out, what it costs and when it is due.',
    },
    {
      title: 'Confidentiality agreement',
      text: 'We can sign it before the assessment. It protects your information even if you never hire us.',
    },
    {
      title: 'Code ownership',
      text: 'On final payment, the code written for you becomes yours. You can continue with another team whenever you like.',
    },
    {
      title: 'Support included',
      text: 'After handover we fix errors at no cost for the period set in the contract.',
    },
    {
      title: 'A clear way out',
      text: 'If you decide to stop, you pay only for the work done so far and keep the progress.',
    },
    {
      title: 'An honest answer',
      text: 'If your problem can be solved without software, we tell you at the assessment.',
    },
  ],
};

export const faqContent = {
  id: 'questions',
  title: 'Frequently asked questions',
  items: [
    {
      question: 'How much does a project cost?',
      answer:
        'It depends on scope, which is why the assessment comes first: a fixed quote comes out of it, with no surprise costs. We work in phases so you see results running before committing the whole budget.',
    },
    {
      question: 'Who owns the code when it is finished?',
      answer:
        'You do, entirely. We hand over the full source code, the documentation and the access credentials. There are no monthly licences to use your own system and no forced dependency on us.',
    },
    {
      question: 'I already use other systems. Do I have to drop them?',
      answer:
        'No. A large part of our work is integration: making your invoicing, inventory and sales talk to each other. We only replace what is genuinely worth replacing.',
    },
    {
      question: 'How long does a project take?',
      answer:
        'A focused automation: weeks. A complete system: two to four months depending on scope. Either way we deliver in phases, so you see working progress from the first weeks.',
    },
    {
      question: 'What happens after launch?',
      answer:
        'The contract includes a support period at no cost to fix errors. After that you can agree a monthly maintenance plan, ask for one-off changes or carry on by yourself: you have the code and the documentation.',
    },
    {
      question: 'Do you work with companies in other countries?',
      answer:
        'Yes. We are based in Colombia and work remotely, in Spanish and English. Meetings are by video call and you review progress online.',
    },
    {
      question: 'How do you look after my company’s information?',
      answer:
        'We can sign a confidentiality agreement before you share the details. In the system itself, each person signs in with their own account and sees only what their role allows.',
    },
  ],
};

export const contactContent = {
  id: 'contact',
  title: 'Tell us what is taking up your time',
  subtitle:
    'The assessment is free, with no commitment. When you send, WhatsApp opens with your message ready.',
  fields: {
    name: { label: 'Name', placeholder: 'Your full name' },
    company: { label: 'Company', placeholder: 'Your company' },
    message: {
      label: 'What do you need to solve?',
      placeholder: 'e.g. "We enter orders by hand and lose hours every week…"',
    },
  },
  consent: {
    label: 'I have read and accept the',
    linkLabel: 'Privacy Notice',
  },
  /* Message that opens in WhatsApp. {name} and {company} are replaced. */
  whatsappMessage: {
    greeting: 'Hi KiboCode 👋',
    intro: "I'm {name}, from {company}.",
  },

  submitLabel: 'Send via WhatsApp',
  preferenceForm: 'Or contact us directly',
  replyNote: 'We reply within 24 business hours.',
  emailLabel: 'Email',
  scheduleLabel: 'Book a 30-minute call',
  whatsappLabel: 'WhatsApp',
  directMessage: "Hi, I'm interested in starting a project with KiboCode.",
  successMessage: 'WhatsApp is open with your message ready — just hit send.',
};

export const notFoundContent = {
  pageTitle: 'Page not found | KiboCode',
  eyebrow: 'Error 404',
  title: 'This page does not exist.',
  text: 'The link may be mistyped, or the page may have moved.',
  homeLabel: 'Back to home',
};
