/** Hours calculator. Same shape as the Spanish version. */
export const calculatorContent = {
  crumb: 'Calculator',
  title: 'How many hours do you lose to repeated tasks?',
  subtitle:
    'Think of a task done by hand every week: entering orders, building a report, copying data. Enter your numbers and see what it adds up to in a year.',
  seo: {
    title: 'Calculator: hours lost to manual tasks | KiboCode',
    description:
      'Work out for free how many hours and how much money a manual task takes from your company each year. No sign-up: enter your numbers and see.',
  },
  formTitle: 'Your numbers',
  fields: {
    people: { label: 'How many people do the task?' },
    hours: { label: 'How many hours a week does each one spend on it?' },
    rate: {
      label: 'How much does an hour of work cost you?',
      hint: 'Optional, in US dollars. Add salary and benefits, and divide by the hours in a month.',
    },
  },
  resultTitle: 'In a year that is',
  hoursUnit: 'hours',
  monthly: 'About {hours} hours every month.',
  days: 'The same as {days} full 8-hour working days.',
  cost: 'It costs you around {cost} a year.',
  noCost: 'Add the hourly cost to see how much money it is.',
  empty: 'Enter how many people and how many hours to see the result.',
  assumption:
    'We count 48 working weeks a year. It is an estimate based on your data, and not all of that time can be recovered.',
  privacy: 'Your numbers are not stored and do not leave your browser, unless you write to us.',
  cta: 'Send the result on WhatsApp',
  message:
    'Hi KiboCode, I used the calculator. People doing the task: {people}. Hours a week for each: {hours}. Total per year: {year} hours. The task is: ',
  locale: 'en-US',
  next: {
    title: 'What to do with this result',
    items: [
      {
        title: 'If it is small, leave it',
        text: 'A task that takes a few hours a year does not justify development. A tidier template may be enough.',
      },
      {
        title: 'If it is always the same, automate it',
        text: 'When the steps never change, a program can do them and warn you if something does not add up.',
      },
      {
        title: 'If it changes every time, sort it out first',
        text: 'Automating a confusing process only makes it confusing faster. Define the steps before that.',
      },
    ],
  },
  band: {
    title: 'How many hours a year go into repeated tasks?',
    text: 'Work it out with your own numbers. Free, no sign-up.',
    link: 'Open the calculator',
  },
};
