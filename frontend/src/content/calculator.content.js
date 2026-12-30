/** Calculadora de horas: el visitante pone sus datos, aquí no hay cifras nuestras. */
export const calculatorContent = {
  crumb: 'Calculadora',
  title: '¿Cuántas horas pierdes en tareas repetidas?',
  subtitle:
    'Piensa en una tarea que se haga a mano cada semana: pasar pedidos, armar un reporte, copiar datos. Pon tus números y mira cuánto suma en un año.',
  seo: {
    title: 'Calculadora de horas perdidas en tareas manuales | KiboCode',
    description:
      'Calcula gratis cuántas horas y cuánto dinero al año consume una tarea manual en tu empresa. Sin registro: pones tus números y ves el resultado.',
  },
  formTitle: 'Tus números',
  fields: {
    people: { label: '¿Cuántas personas hacen la tarea?' },
    hours: { label: '¿Cuántas horas a la semana le dedica cada una?' },
    rate: {
      label: '¿Cuánto te cuesta una hora de trabajo?',
      hint: 'Opcional, en pesos colombianos. Suma salario y prestaciones, y divide por las horas del mes.',
    },
  },
  resultTitle: 'Al año son',
  hoursUnit: 'horas',
  monthly: 'Unas {hours} horas cada mes.',
  days: 'Equivale a {days} jornadas completas de 8 horas.',
  cost: 'Te cuesta alrededor de {cost} al año.',
  noCost: 'Añade el costo por hora para ver cuánto dinero es.',
  empty: 'Escribe cuántas personas y cuántas horas para ver el resultado.',
  assumption:
    'Contamos 48 semanas de trabajo al año. Es una estimación con tus datos, y no todo ese tiempo se puede recuperar.',
  privacy: 'Tus números no se guardan ni salen de tu navegador, salvo que nos escribas.',
  cta: 'Enviar el resultado por WhatsApp',
  message:
    'Hola KiboCode, usé la calculadora. Personas que hacen la tarea: {people}. Horas por semana de cada una: {hours}. Total al año: {year} horas. La tarea es: ',
  locale: 'es-CO',
  next: {
    title: 'Qué hacer con este resultado',
    items: [
      {
        title: 'Si es poco, déjalo así',
        text: 'Una tarea de pocas horas al año no justifica un desarrollo. Una plantilla mejor ordenada puede bastar.',
      },
      {
        title: 'Si se repite igual, automatízala',
        text: 'Cuando los pasos son siempre los mismos, un programa puede hacerlos y avisar si algo no cuadra.',
      },
      {
        title: 'Si cambia cada vez, ordénala primero',
        text: 'Automatizar un proceso confuso solo lo hace confuso más rápido. Antes conviene definir los pasos.',
      },
    ],
  },
  band: {
    title: '¿Cuántas horas al año se van en tareas repetidas?',
    text: 'Calcúlalo con tus propios números. Es gratis y sin registro.',
    link: 'Abrir la calculadora',
  },
};
