/**
 * Capa de contenido: todo el copy de la landing vive aquí,
 * desacoplado de los componentes de presentación.
 *
 * Regla: aquí solo entran compromisos que cumplimos y hechos que se pueden
 * comprobar. Nada de cifras de resultados hasta tener clientes que las avalen.
 */
export { projects, projectPage } from './projects.content.js';
export { calculatorContent } from './calculator.content.js';
export { services, servicePage, servicesPage } from './services.content.js';
export { guides, guidesPage } from './guides.content.js';

export const navLinks = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Garantías', href: '#garantias' },
  { label: 'Preguntas', href: '#preguntas' },
];

export const uiContent = {
  cta: 'Agendar diagnóstico gratis',
  menuOpen: 'Abrir menú',
  menuClose: 'Cerrar menú',
  homeLabel: 'inicio',
  skip: 'Saltar al contenido',
  newTab: '(se abre en otra pestaña)',
  whatsappCta: 'WhatsApp',
  whatsappTopic: 'Hola KiboCode, estoy viendo «{topic}» en su página y quiero preguntar: ',
  breadcrumb: 'Ruta de navegación',
  home: 'Inicio',
};

/* Se ofrece a quien llega en el otro idioma, escrito en el suyo. */
export const languageHint = {
  text: 'Esta página también está en español.',
  action: 'Ver en español',
  dismiss: 'Cerrar',
};

export const footerContent = {
  tagline: 'Software a medida para empresas. Desde Colombia, en remoto para cualquier país.',
  projects: 'Proyectos',
  services: 'Servicios',
  allServices: 'Todos los servicios',
  contact: 'Contacto',
  privacy: 'Aviso de Privacidad',
  responsible: 'Responsable',
};

export const heroContent = {
  title: 'Software a medida para que tu empresa deje de trabajar a mano',
  subtitle:
    'Estudiamos cómo opera tu negocio y construimos el sistema que le hace falta. Hablas directo con quien lo programa y el código es tuyo.',
  primaryCta: 'Agendar diagnóstico gratis',
  secondaryCta: { label: 'Ver proyectos', href: '#proyectos' },
  shotCaption: 'Divinity, nuestra plataforma para gimnasios. Datos de demostración.',
};

export const commitments = [
  { title: 'Cotización cerrada', text: 'Sabes el precio antes de empezar.' },
  { title: 'Avances cada semana', text: 'Ves el sistema funcionando, no informes.' },
  { title: 'Código 100% tuyo', text: 'Sin licencias por usar tu propio sistema.' },
  { title: 'Respuesta en 24 horas hábiles', text: 'De quien construye, sin intermediarios.' },
];

export const projectsContent = {
  id: 'proyectos',
  title: 'Lo que hemos construido',
  subtitle: 'Productos nuestros, de principio a fin. Dos puedes probarlos ahora mismo.',
};

export const servicesContent = {
  id: 'servicios',
  title: 'En qué te podemos ayudar',
  subtitle: 'Del sistema que dirige tu operación al computador en el que lo usas.',
};

export const methodologyContent = {
  id: 'proceso',
  title: 'Cómo trabajamos',
  subtitle: 'Tres etapas. En cada una recibes algo concreto que puedes revisar.',
  deliverableLabel: 'Recibes',
  steps: [
    {
      title: 'Diagnóstico y propuesta',
      description:
        'Revisamos contigo dónde se pierde tiempo y dónde aparecen los errores. De ahí sale el diseño del sistema.',
      deliverable: 'Mapa del proceso, propuesta técnica y cotización cerrada.',
    },
    {
      title: 'Desarrollo por entregas',
      description:
        'Construimos por partes y las probamos con casos reales de tu operación. Si algo no encaja, se corrige a tiempo.',
      deliverable: 'Avances funcionando cada semana.',
    },
    {
      title: 'Puesta en marcha y soporte',
      description:
        'Publicamos el sistema, capacitamos a tu equipo y corregimos sin costo los errores que aparezcan en el período acordado.',
      deliverable: 'Código fuente, accesos, documentación y acta de entrega.',
    },
  ],
};

export const guaranteesContent = {
  id: 'garantias',
  title: 'Lo que te protege, por escrito',
  subtitle:
    'Contratar software da miedo cuando no sabes qué vas a recibir. Por eso lo dejamos firmado antes de empezar.',
  items: [
    {
      title: 'Contrato con alcance y precio',
      text: 'Qué se construye, qué queda fuera, cuánto cuesta y en qué plazos.',
    },
    {
      title: 'Acuerdo de confidencialidad',
      text: 'Podemos firmarlo antes del diagnóstico. Protege tu información aunque no llegues a contratarnos.',
    },
    {
      title: 'Cesión del código',
      text: 'Con el pago final, el código hecho para ti pasa a ser tuyo. Puedes seguir con otro equipo cuando quieras.',
    },
    {
      title: 'Soporte incluido',
      text: 'Después de la entrega corregimos los errores sin costo durante el período fijado en el contrato.',
    },
    {
      title: 'Salida clara',
      text: 'Si decides parar, pagas solo lo hecho hasta ese momento y te llevas los avances.',
    },
    {
      title: 'Una respuesta honesta',
      text: 'Si tu problema se arregla sin software, te lo decimos en el diagnóstico.',
    },
  ],
};

export const faqContent = {
  id: 'preguntas',
  title: 'Preguntas frecuentes',
  items: [
    {
      question: '¿Cuánto cuesta un proyecto?',
      answer:
        'Depende del alcance, y por eso el diagnóstico es primero: de ahí sale una cotización cerrada, sin costos sorpresa. Trabajamos por fases para que veas resultados funcionando antes de comprometer todo el presupuesto.',
    },
    {
      question: '¿De quién es el código al terminar?',
      answer:
        'Tuyo, al 100%. Entregamos el código fuente completo, la documentación y los accesos. No hay licencias mensuales por usar tu propio sistema ni dependencia obligada con nosotros.',
    },
    {
      question: 'Ya uso otros sistemas, ¿tengo que abandonarlos?',
      answer:
        'No. Gran parte de nuestro trabajo es integración: hacer que tu facturación, tu inventario y tus ventas se comuniquen entre sí. Solo reemplazamos lo que de verdad conviene reemplazar.',
    },
    {
      question: '¿Cuánto tarda un proyecto?',
      answer:
        'Una automatización acotada: semanas. Un sistema completo: de 2 a 4 meses según el alcance. En ambos casos entregamos por fases, así que ves avances funcionando desde las primeras semanas.',
    },
    {
      question: '¿Qué pasa después del lanzamiento?',
      answer:
        'El contrato incluye un período de soporte sin costo para corregir errores. Después puedes acordar un mantenimiento mensual, pedir ajustes puntuales o seguir por tu cuenta: tienes el código y la documentación.',
    },
    {
      question: '¿Trabajan con empresas de otros países?',
      answer:
        'Sí. Estamos en Colombia y trabajamos en remoto, en español y en inglés. Las reuniones son por videollamada y los avances los revisas en línea.',
    },
    {
      question: '¿Cómo cuidan la información de mi empresa?',
      answer:
        'Podemos firmar un acuerdo de confidencialidad antes de que nos cuentes los detalles. En el sistema, cada persona entra con su cuenta y ve solo lo que su rol permite.',
    },
  ],
};

export const contactContent = {
  id: 'contacto',
  title: 'Cuéntanos qué te está quitando tiempo',
  subtitle:
    'El diagnóstico es gratis y sin compromiso. Al enviar se abre WhatsApp con tu mensaje listo.',
  fields: {
    name: { label: 'Nombre', placeholder: 'Tu nombre completo' },
    company: { label: 'Empresa', placeholder: 'Tu empresa' },
    message: {
      label: '¿Qué necesitas resolver?',
      placeholder:
        'Ej.: "Capturamos pedidos a mano y perdemos horas cada semana…"',
    },
  },
  consent: {
    label: 'He leído y acepto el',
    linkLabel: 'Aviso de Privacidad',
  },

  /* Mensaje que se abre en WhatsApp. {name} y {company} se sustituyen. */
  whatsappMessage: {
    greeting: 'Hola KiboCode 👋',
    intro: 'Soy {name}, de {company}.',
  },

  submitLabel: 'Enviar por WhatsApp',
  preferenceForm: 'O contáctanos directamente',
  whatsappLabel: 'WhatsApp',
  directMessage: 'Hola, me interesa iniciar un proyecto con KiboCode.',
  emailLabel: 'Correo',
  scheduleLabel: 'Agendar una llamada de 30 minutos',
  replyNote: 'Te respondemos en menos de 24 horas hábiles.',
  successMessage:
    'Se abrió WhatsApp con tu mensaje listo — solo presiona enviar.',
};

export const notFoundContent = {
  pageTitle: 'Página no encontrada | KiboCode',
  eyebrow: 'Error 404',
  title: 'Esta página no existe.',
  text: 'Puede que el enlace esté mal escrito o que la página haya cambiado de sitio.',
  homeLabel: 'Volver al inicio',
};
