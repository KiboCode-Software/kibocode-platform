/** Services: the summary is used on the home page, the rest on each page. */
export const services = [
  {
    key: 'medida',
    title: 'Custom software development',
    problem: 'Off-the-shelf software makes you bend your operation to fit the tool.',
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
    key: 'automatizacion',
    title: 'Process automation',
    problem: 'Your team copies the same data from email to spreadsheet and from spreadsheet to system.',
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
    problem: 'Inventory, clients and payments spread across files and two people’s memory.',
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
    title: 'Computer maintenance',
    area: 'Only in Pereira and Dosquebradas, Colombia',
    cities: ['Pereira', 'Dosquebradas'],
    problem: 'A computer that is slow, overheats or will not start can stop a whole day’s work.',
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
