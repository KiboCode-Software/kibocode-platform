/** Services: the summary is used on the home page, the rest on each page. */
export const services = [
  {
    key: 'medida',
    title: 'Custom software development',
    summary:
      'Client portals, quoting tools, web platforms and apps built around your real process.',
    seo: {
      title: 'Custom software development for companies | KiboCode',
      description:
        'We build custom web platforms, client portals and apps. Fixed quote, weekly deliveries and source code that is 100% yours.',
    },
    lead:
      'We build the system your company needs when no product on the market fits the way you work.',
    includes: [
      'Portals for clients, suppliers or field teams',
      'Online quotes, orders and approvals',
      'Web platforms that also work on phones',
      'Desktop apps for when you need to work offline',
    ],
    fits: [
      'Your process is part of what sets you apart and you do not want to swap it for someone else’s.',
      'You pay for several tools and still finish the work by hand.',
      'You want to own the system rather than pay a licence per user.',
    ],
    notFits:
      'If an existing product covers your need well, buying it is the better choice. We will tell you so at the assessment.',
    questions: [
      {
        question: 'What do I need to have ready?',
        answer:
          'Just be able to tell us how you work today and what costs you most. No technical documents needed: we prepare the process map and the proposal.',
      },
      {
        question: 'Can I start small?',
        answer:
          'Yes. We work in phases, so you usually start with the part that saves the most time and expand once you are using it.',
      },
    ],
    project: 'divinity',
  },
  {
    key: 'web',
    title: 'Websites and online stores',
    summary:
      'Websites to present your business and stores to sell online, with payments and a presence on Google.',
    seo: {
      title: 'Websites and online stores for businesses | KiboCode',
      description:
        'We design websites and online stores with payments through Wompi, Bold, Mercado Pago or PayU, and we work on your SEO and Google Maps listing.',
    },
    lead:
      'We build your website or store, connect it to your payments and prepare it to be found on Google.',
    groups: [
      {
        title: 'Websites',
        note: 'So people get to know you and get in touch.',
        items: [
          'Your own design, adapted to phones',
          'WhatsApp button and contact form',
          'A page for each service you offer',
        ],
      },
      {
        title: 'Online stores',
        note: 'So you can sell without relying on messages.',
        items: [
          'Catalogue, cart and orders',
          'Payments with Wompi, Bold, Mercado Pago or PayU',
          'A panel to change products and prices',
        ],
      },
      {
        title: 'Presence on Google',
        note: 'So people who are already searching can find you.',
        items: [
          'SEO: structure, copy and speed',
          'Your business listing on Google Maps',
          'Google Search Console set-up and follow-up',
        ],
      },
      {
        title: 'Website maintenance',
        note: 'Even if someone else built it.',
        items: [
          'Updates and backups',
          'Bug fixes',
          'Changes to copy, images and sections',
        ],
      },
    ],
    questions: [
      {
        question: 'What do I need to get started?',
        answer:
          'Tell us what you sell and to whom. If you have a logo, photos and copy, we use them; if not, we work out with you what is needed and set it out in the proposal.',
      },
      {
        question: 'Do you guarantee first place on Google?',
        answer:
          'No, and nobody can: Google decides the ranking. What we do is build the site properly and work on the searches that matter to you.',
      },
      {
        question: 'Are there costs besides development?',
        answer:
          'Yes. The domain, the hosting and the payment gateway fee are charged by each provider. We explain them before starting.',
      },
    ],
  },
  {
    key: 'apps',
    title: 'Android and desktop apps',
    summary: 'Apps for your team’s or your customers’ phones, and programs for the computer.',
    seo: {
      title: 'Android and desktop app development | KiboCode',
      description:
        'We develop Android apps and desktop programs tailored to your business and connected to the systems you already use.',
    },
    lead: 'We develop the app your team or your customers will use, on their phone or computer.',
    includes: [
      'Android apps for customers or field teams',
      'Desktop programs that work offline',
      'Connection to your system, your store or your database',
      'Use of the phone’s camera, location or notifications',
    ],
    fits: [
      'Your team works on the road and writes on paper what someone types up later.',
      'You need to keep working when the internet goes down.',
      'The app will be used every day, not once a month.',
    ],
    notFits:
      'If you only want to show information or take an occasional order, a website costs less and nobody has to install anything.',
    questions: [
      {
        question: 'Do you also build iPhone apps?',
        answer:
          'Not for now: we develop for Android and for computers. If you also need to reach iPhone users, a web platform works on any phone.',
      },
      {
        question: 'Do you publish it on Google Play?',
        answer:
          'We can take care of it when it is in the scope. The account is in your name and Google reviews every app before approving it.',
      },
    ],
    project: 'nucleo',
  },
  {
    key: 'chatbots',
    title: 'Chatbots and AI assistants',
    summary: 'They reply on WhatsApp or on your website, using your company’s information.',
    seo: {
      title: 'AI chatbots for WhatsApp and websites | KiboCode',
      description:
        'We build chatbots for WhatsApp and websites, and AI assistants that answer with your company’s information and hand over to a person when needed.',
    },
    lead:
      'We build assistants that answer the usual questions and pass your team the conversations that need a person.',
    includes: [
      'Chatbot for WhatsApp or for your website',
      'Assistants that answer from your documents, prices and policies',
      'Collection of details, orders or appointment requests',
      'Handover to a person when the assistant does not know the answer',
    ],
    fits: [
      'You answer the same questions every day.',
      'People write after hours and by the time you reply they have bought elsewhere.',
      'Your team loses time looking for information in internal documents.',
    ],
    notFits:
      'If you get few messages or every case is different, you are better off replying in person.',
    questions: [
      {
        question: 'Can the assistant make mistakes?',
        answer:
          'Yes, like any AI system. That is why we limit its answers to information you approve, test it with real questions and keep the handover to a person close at hand.',
      },
      {
        question: 'Are there monthly costs?',
        answer:
          'There may be: WhatsApp and AI providers charge by usage. We estimate them with you before starting, based on how many messages you receive.',
      },
    ],
  },
  {
    key: 'automatizacion',
    title: 'Process automation',
    summary:
      'We connect your tools, keep information in sync and turn manual reports into automatic ones.',
    seo: {
      title: 'Process automation and integrations | KiboCode',
      description:
        'We connect your systems through APIs, sync data and automate reports and repetitive tasks so your team can stop copying and pasting.',
    },
    lead:
      'We make your tools pass information to each other, so nobody has to copy it by hand.',
    includes: [
      'API integration between invoicing, inventory, sales and other systems',
      'Reports that build and send themselves',
      'Data import and validation from Excel or CSV',
      'Alerts when something expires, is missing or does not add up',
    ],
    fits: [
      'There is a task repeated every day or week, always with the same steps.',
      'Two systems hold the same data and rarely agree.',
      'Reports arrive late because someone has to put them together.',
    ],
    notFits:
      'If the task happens a few times a year or changes every time, automating it usually costs more than it saves.',
    questions: [
      {
        question: 'Do I have to change the systems I already use?',
        answer:
          'No. The idea is to connect them. We only suggest replacing one when it cannot be integrated or costs more to keep.',
      },
      {
        question: 'How long does an automation take?',
        answer:
          'A contained automation usually takes weeks. The exact timeline goes in the proposal, once we have reviewed the systems to connect.',
      },
    ],
    project: 'divinity',
  },
  {
    key: 'gestion',
    title: 'Management systems',
    summary:
      'One place for clients, inventory, payments and operations, with role permissions and current data.',
    seo: {
      title: 'Custom management systems and CRM | KiboCode',
      description:
        'Custom internal systems to manage clients, inventory, payments and operations, with role permissions, change history and up-to-date reports.',
    },
    lead:
      'We bring your operation into one internal system where everyone sees what they need and the numbers are current.',
    includes: [
      'Clients, sales and follow-up (CRM)',
      'Inventory, orders and suppliers',
      'Payments, balances and cash-up',
      'Role permissions, change history and reports',
    ],
    fits: [
      'You depend on a spreadsheet only one person understands.',
      'You find out how the month went once it is over.',
      'You have several locations or teams, each with its own records.',
    ],
    notFits:
      'If your operation is standard and a commercial system covers it, adapting to that may be the better deal. We go over it with you before quoting.',
    questions: [
      {
        question: 'Can you bring in what I have in spreadsheets?',
        answer:
          'Yes, when it is part of the project scope. We review the files, fix duplicates with you and load the data before the system goes live.',
      },
      {
        question: 'Who can see each piece of data?',
        answer:
          'You decide. Permissions are set by role, so each person can only reach the part that concerns them.',
      },
    ],
    project: 'divinity',
  },
  {
    key: 'mantenimiento',
    related: ['soporte', 'pereira', 'medida'],
    title: 'Computer maintenance',
    area: 'Only in Pereira and Dosquebradas, Colombia',
    cities: ['Pereira', 'Dosquebradas'],
    summary: 'Preventive and corrective maintenance for desktop and laptop computers.',
    seo: {
      title: 'Computer maintenance in Pereira and Dosquebradas',
      description:
        'Preventive and corrective maintenance for desktops and laptops in Pereira and Dosquebradas, Colombia: cleaning, checks, fault diagnosis and repair.',
    },
    lead:
      'Preventive and corrective maintenance to keep your computers running well for longer.',
    groups: [
      {
        title: 'Preventive maintenance',
        items: [
          'Internal and external cleaning',
          'Temperature, ventilation and thermal paste check',
          'Disk and memory health check',
          'System updates and optimisation',
        ],
        note: 'For computers that work and that you want to keep that way.',
      },
      {
        title: 'Corrective maintenance',
        items: [
          'Diagnosis of computers that will not start, shut down or freeze',
          'Replacement of faulty parts such as disk, memory or fan',
          'System and software reinstallation',
          'Removal of viruses and unwanted software',
        ],
        note: 'For computers that already have a fault.',
      },
    ],
    questions: [
      {
        question: 'Which cities do you cover?',
        answer:
          'This service is available only in Pereira and Dosquebradas, in Risaralda, Colombia. Our software services are provided remotely, wherever you are.',
      },
      {
        question: 'How often is preventive maintenance needed?',
        answer:
          'As a guide, once or twice a year. More often makes sense if the computer runs for many hours or sits in a dusty place.',
      },
      {
        question: 'Could I lose my files?',
        answer:
          'Cleaning does not touch your files. If a repair means formatting or replacing the disk, we talk to you first to decide what to do with your information.',
      },
    ],
    contact: {
      title: 'Tell us what is wrong with your computer',
      label: 'Message us on WhatsApp',
      message:
        'Hi KiboCode, I need maintenance for a computer. I am in (Pereira or Dosquebradas) and the problem is: ',
    },
  },
  {
    key: 'soporte',
    related: ['mantenimiento', 'pereira', 'medida'],
    title: 'Monthly IT support for companies',
    area: 'Only in Pereira and Dosquebradas, Colombia',
    cities: ['Pereira', 'Dosquebradas'],
    summary:
      'A monthly plan that keeps your company’s computers up to date and gives you someone to call.',
    seo: {
      title: 'IT support for companies in Pereira and Dosquebradas',
      description:
        'Monthly IT support for companies in Pereira and Dosquebradas, Colombia: computer maintenance, fault handling and help for your team.',
    },
    lead:
      'We look after your company’s computers every month, so that a fault does not stop the work.',
    groups: [
      {
        title: 'What the plan covers',
        note: 'The details are adapted to your company and put in writing.',
        items: [
          'Scheduled preventive maintenance',
          'Fault diagnosis and handling',
          'Software installation and updates',
          'Help for your team with day-to-day problems',
        ],
      },
      {
        title: 'It makes sense if…',
        note: 'Designed for companies without an IT department.',
        items: [
          'When a computer fails, you do not know who to call.',
          'Several people’s work depends on their computers.',
          'You prefer a monthly fee to paying for each emergency separately.',
        ],
      },
    ],
    questions: [
      {
        question: 'Which cities is it available in?',
        answer:
          'Only in Pereira and Dosquebradas, in Risaralda, Colombia. Our software services are provided remotely, wherever you are.',
      },
      {
        question: 'What does the price depend on?',
        answer:
          'On how many computers you have, their condition and what you want to include. We review it with you and give you a monthly price before starting.',
      },
      {
        question: 'I only need one computer fixed. Do I have to pay for a plan?',
        answer: 'No. For a one-off case there is our computer maintenance service.',
      },
    ],
    contact: {
      title: 'Tell us how many computers your company has',
      label: 'Message us on WhatsApp',
      message:
        'Hi KiboCode, I would like information about monthly IT support. My company is in (Pereira or Dosquebradas) and the number of computers is: ',
    },
  },
  /* Con `parent`: tienen página propia, pero no salen en la portada. */
  {
    key: 'tiendas',
    parent: 'web',
    title: 'Online stores',
    summary: 'Your catalogue, payments and orders in a store of your own.',
    seo: {
      title: 'Online store development in Colombia | KiboCode',
      description:
        'We build online stores with catalogue, cart and payments through Wompi, Bold, Mercado Pago or PayU, so you can sell without taking orders by chat.',
    },
    lead:
      'We build a store where your customers choose, pay and leave the order ready, without you handling every sale by chat.',
    includes: [
      'Catalogue with categories, photos, sizes or variants',
      'Cart and payments with Wompi, Bold, Mercado Pago or PayU',
      'A panel to change products, prices and stock',
      'Organised orders and a notice for every sale',
    ],
    fits: [
      'You sell on Instagram or WhatsApp and can no longer keep up with replies.',
      'You repeat prices, sizes and payment methods in every conversation.',
      'You want to sell when the business is closed too.',
    ],
    notFits:
      'If you have few products or are just starting, a payment link and a good WhatsApp catalogue may be enough for now.',
    questions: [
      {
        question: 'Which payment gateway suits me?',
        answer:
          'It depends on the payment methods your customers use, the fee and how long the money takes to reach you. We work with Wompi, Bold, Mercado Pago and PayU, and compare them with you before deciding.',
      },
      {
        question: 'Can I run the store myself?',
        answer:
          'Yes. You change products, prices and stock from a panel, and we show you how to use it before going live.',
      },
      {
        question: 'Can it be connected to my inventory?',
        answer:
          'Yes, when your system allows connections. We check it at the assessment and, if it is not possible, suggest an alternative.',
      },
    ],
  },
  {
    key: 'seo',
    parent: 'web',
    includesTitle: 'What we do',
    title: 'Google ranking (SEO)',
    summary: 'So your business shows up when someone searches for what you sell.',
    seo: {
      title: 'Google ranking (SEO) for businesses | KiboCode',
      description:
        'We improve your website’s structure, copy and speed, and your Google Maps listing, so people already searching for what you offer can find you.',
    },
    lead:
      'We work on your website and your Google listing so that people already searching for what you offer can find you.',
    includes: [
      'Technical review: indexing, speed and mobile version',
      'Pages and copy for the searches that matter to you',
      'Your Google Maps listing, complete and up to date',
      'Measurement with Google Search Console',
    ],
    fits: [
      'You search for what you sell and only your competitors appear.',
      'Your website is live but hardly anyone reaches it.',
      'You depend on paid ads to be found.',
    ],
    notFits:
      'If you need sales this very week, ads are faster. SEO takes months to show, although it does not switch off when you stop paying.',
    questions: [
      {
        question: 'How long until I notice it?',
        answer:
          'It usually takes months, and depends on your competition and the state of your website. That is why we measure from the start which searches show you and which bring visits.',
      },
      {
        question: 'Do you guarantee first place?',
        answer:
          'No, and be wary of anyone who promises it: Google decides the ranking. We show you the work done and the data for each search.',
      },
      {
        question: 'Does it work for a website someone else built?',
        answer:
          'Yes, if we have access to edit it. We first check its condition and tell you whether to improve or rebuild it.',
      },
    ],
  },
  {
    key: 'pereira',
    parent: 'medida',
    related: ['mantenimiento', 'soporte', 'medida'],
    title: 'Software development in Pereira and Dosquebradas',
    summary: 'Software, websites and IT support for businesses in Colombia’s Coffee Region.',
    cities: ['Pereira', 'Dosquebradas'],
    seo: {
      title: 'Software development in Pereira, Colombia | KiboCode',
      description:
        'Custom software, websites, apps and chatbots for companies in Pereira and Dosquebradas, Colombia, with in-person computer maintenance and support.',
    },
    lead:
      'We develop software and websites for businesses in Pereira and Dosquebradas, and here we also look after the computers you use them on.',
    groups: [
      {
        title: 'In person, only here',
        note: 'Services we do not provide in other cities.',
        items: [
          'Preventive and corrective computer maintenance',
          'Monthly IT support for companies',
        ],
      },
      {
        title: 'Development, remotely',
        note: 'With progress you review online every week.',
        items: [
          'Custom software and management systems',
          'Websites, online stores and Google ranking',
          'Android and desktop apps',
          'Chatbots and process automation',
        ],
      },
    ],
    questions: [
      {
        question: 'What does my company gain from one provider for both?',
        answer:
          'A single contact. If something fails, you do not have to work out whether it is the program or the computer before knowing who to call.',
      },
      {
        question: 'Do you work with small businesses?',
        answer:
          'Yes. We start with the part that helps you most and expand later. If you do not need software, we tell you that too.',
      },
      {
        question: 'Do you cover other cities in the Coffee Region?',
        answer:
          'We build software and websites remotely for any city. In-person maintenance and support are only for Pereira and Dosquebradas.',
      },
    ],
  },
];

export const servicePage = {
  crumb: 'Services',
  includesTitle: 'What we can build',
  fitsTitle: 'It makes sense if…',
  notFitsTitle: 'When it does not',
  projectTitle: 'An example of our work',
  questionsTitle: 'Questions about this service',
  otherTitle: 'Other services',
  readMore: 'View this service',
};

/** Índice de servicios. */
export const servicesPage = {
  title: 'Software, web and support services',
  subtitle: 'Choose where to start. If you are not sure, tell us the problem and we will look at it with you.',
  seo: {
    title: 'Software, web, app and chatbot services | KiboCode',
    description:
      'All our services: custom software, websites, online stores, Android apps, chatbots, automation, management systems and IT support in Colombia.',
  },
};
