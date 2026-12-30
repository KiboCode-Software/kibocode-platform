/** Project case studies. Same facts as the Spanish version. */
export const projects = [
  {
    key: 'divinity',
    name: 'Divinity',
    category: 'Web platform for gyms',
    summary:
      'Members, payments, access control, classes and reports for a gym in one system, for one location or several.',
    seo: {
      title: 'Divinity: gym management software | KiboCode',
      description:
        'Case study: a web platform for gyms with members, payments, access control, classes, multiple locations and a member portal. Built by KiboCode.',
    },
    problem: {
      title: 'The front desk cannot stop to look things up in a notebook',
      paragraphs: [
        'At a gym, almost everything happens at the desk: someone walks in, someone renews, someone asks what they owe. When payments sit in a spreadsheet and expiry dates in one person’s memory, expired memberships slip through and the till never adds up.',
      ],
    },
    solution: {
      title: 'One search box to help every member',
      paragraphs: [
        'Front-desk staff search by name, ID or card and see at once whether the membership is up to date. From there they check the member in, take a payment or make a sale. If the membership has expired, the system says so and offers to renew it on the spot.',
        'Each gym chooses which modules it uses, and each worker sees only what their role allows.',
      ],
    },
    features: [
      { title: 'Payments and balances', text: 'Renewals, part payments, PDF receipts and end-of-day cash-up. A wrong payment is voided with a reason, never deleted.' },
      { title: 'Access control', text: 'Check-in by card, code or search. An expired membership is blocked or flagged, as the gym decides.' },
      { title: 'Classes and capacity', text: 'A weekly calendar with instructors, bookings and places for every session.' },
      { title: 'Multiple locations', text: 'Check-ins, payments and reports by location or for the whole business.' },
      { title: 'Member portal', text: 'Members check their membership, payments and classes from their phone.' },
      { title: 'Permissions and audit trail', text: 'Actions by role and a record of who made each sensitive change.' },
    ],
    shots: [
      { file: 'divinity-panel', alt: 'Divinity dashboard with quick actions, the day’s summary and memberships about to expire.' },
      { file: 'divinity-clases', alt: 'Divinity weekly class calendar with bookings and capacity.' },
      { file: 'divinity-pagos', alt: 'Divinity payments screen with expired and expiring memberships.' },
      { file: 'divinity-asistencia', alt: 'Divinity check-in screen by card, name or face.' },
    ],
    shotNote: 'Screenshots use demo data. The interface is in Spanish.',
    facts: [
      { label: 'Type', value: 'Multi-company web platform' },
      { label: 'Technology', value: 'Django, React, TypeScript and PostgreSQL' },
      { label: 'Our role', value: 'Design, development and testing' },
    ],
    link: null,
    schema: { type: 'WebApplication', category: 'BusinessApplication', os: 'Web' },
  },
  {
    key: 'nucleo',
    name: 'Núcleo',
    category: 'Desktop app for Windows',
    summary:
      'Tasks, deadlines, grades and focus sessions in an app that works offline and keeps everything on your computer.',
    seo: {
      title: 'Núcleo: productivity app for Windows | KiboCode',
      description:
        'Case study: a free desktop app to organise work and study on Windows, with no account and no connection needed. Built by KiboCode.',
    },
    problem: {
      title: 'Getting organised should not take yet another account',
      paragraphs: [
        'Tasks live in one app, dates in another and notes in a stray file. Almost all of them ask you to sign up and keep your information on someone else’s servers.',
      ],
    },
    solution: {
      title: 'Everything on your computer, ready when you open it',
      paragraphs: [
        'Núcleo brings the day together in one place and has two modes: Development, for people who code, and Study, for people with exams and assignments. It needs no account, uses no servers and works without internet.',
      ],
    },
    features: [
      { title: 'Deadlines and grades', text: 'Due dates on a timeline and a weighted average for each subject.' },
      { title: 'Focus sessions', text: 'A timer tied to the task you are working on.' },
      { title: 'Technical blockers', text: 'A board for open problems and how they were solved.' },
      { title: 'Spaced repetition', text: 'Notes come back when it is time to review them.' },
      { title: 'Reports', text: 'Export your work as PDF, Markdown or CSV.' },
      { title: 'Privacy', text: 'Windows Hello sign-in, daily backups and encrypted exports.' },
    ],
    shots: [
      { file: 'nucleo-entregas', alt: 'Núcleo shows the next deadline and the ones after it on a timeline.' },
      { file: 'nucleo-notas', alt: 'Averages by subject in Núcleo, with what is still needed to pass.' },
      { file: 'nucleo-bloqueos', alt: 'Núcleo technical blockers board: pending, escalated and solved.' },
      { file: 'nucleo-enfoque', alt: 'Núcleo focus timer tied to a task.' },
    ],
    shotNote: 'The interface is in Spanish.',
    facts: [
      { label: 'Type', value: 'Desktop app, Windows 10 and 11' },
      { label: 'Price', value: 'Free' },
      { label: 'Our role', value: 'Concept, design and development' },
    ],
    link: { url: 'https://nucleo.kibocode.lat', label: 'Download Núcleo' },
    schema: { type: 'SoftwareApplication', category: 'BusinessApplication', os: 'Windows 10, Windows 11', free: true },
  },
  {
    key: 'simulador',
    name: 'Psychology Practice Centre',
    category: 'Web simulator for training',
    summary:
      'Psychology students practise a full consultation with simulated patients and get a competency-based assessment.',
    seo: {
      title: 'Psychology practice simulator | KiboCode',
      description:
        'Case study: a web simulator where psychology students practise interviewing, risk assessment and planning across 28 cases. Built by KiboCode.',
    },
    problem: {
      title: 'The first consultation should not be the first practice',
      paragraphs: [
        'Psychology students need to rehearse an interview before sitting down with a real person. Role play in class helps, but it is hard to repeat and hard to assess the same way for everyone.',
      ],
    },
    solution: {
      title: 'A place where mistakes hurt nobody',
      paragraphs: [
        'Students walk into a reception, choose a patient and go through the whole consultation: arrival, interview, risk assessment, formulation and plan. At the end, the review explains what went well and what was missing.',
        'Each patient returns for follow-up sessions, and how they are doing depends on earlier decisions. It complements supervised practice; it does not replace it.',
      ],
    },
    features: [
      { title: '28 cases', text: 'Four for each of seven specialities, at three levels of difficulty.' },
      { title: 'Competency assessment', text: 'Interview, risk, formulation, plan and time management.' },
      { title: 'Three-session process', text: 'The patient improves, stays the same or gets worse depending on the decisions made.' },
      { title: 'Teacher panel', text: 'Completed sessions and CSV export.' },
      { title: 'AI conversation', text: 'Optional: the simulator works fully without it.' },
      { title: 'On any device', text: 'Runs in the browser, on phones too.' },
    ],
    shots: [
      { file: 'simulador-recepcion', alt: 'Illustrated reception of the simulator with four patients waiting.' },
      { file: 'simulador-agenda', alt: 'Appointment book of the simulator with each patient’s file.' },
    ],
    shotNote: 'The interface is in Spanish.',
    facts: [
      { label: 'Type', value: 'Educational web app' },
      { label: 'Technology', value: 'React and TypeScript' },
      { label: 'Our role', value: 'Design, development and testing' },
    ],
    link: { url: 'https://psico-sim.vercel.app', label: 'Open the simulator' },
    schema: { type: 'WebApplication', category: 'EducationalApplication', os: 'Web' },
  },
];

export const projectPage = {
  crumb: 'Projects',
  factsTitle: 'Project details',
  featuresTitle: 'What it does',
  galleryTitle: 'What it looks like',
  otherTitle: 'Other projects',
  readMore: 'View the project',
};
