/**
 * Servicios. El resumen sale en la portada y el resto en la página propia de
 * cada servicio, que es la que responde a quien busca eso en concreto.
 */
export const services = [
  {
    key: 'medida',
    title: 'Desarrollo de software a medida',
    problem: 'El software genérico te obliga a adaptar tu operación a la herramienta.',
    summary:
      'Portales de clientes, cotizadores, plataformas web y aplicaciones construidas sobre tu proceso real.',
    seo: {
      title: 'Desarrollo de software a medida para empresas | KiboCode',
      description:
        'Desarrollamos plataformas web, portales de clientes y aplicaciones a medida. Cotización cerrada, entregas semanales y código fuente 100% tuyo.',
    },
    lead:
      'Construimos el sistema que tu empresa necesita cuando ningún producto del mercado encaja con tu forma de trabajar.',
    includes: [
      'Portales para clientes, proveedores o equipos en campo',
      'Cotizadores, pedidos y aprobaciones en línea',
      'Plataformas web que también se usan desde el celular',
      'Aplicaciones de escritorio cuando hay que trabajar sin conexión',
    ],
    fits: [
      'Tu proceso es parte de lo que te diferencia y no quieres cambiarlo por el de otro.',
      'Pagas varias herramientas y aun así completas el trabajo a mano.',
      'Quieres ser dueño del sistema en vez de pagar una licencia por usuario.',
    ],
    notFits:
      'Si un producto que ya existe cubre bien tu necesidad, te conviene más contratarlo. Te lo decimos en el diagnóstico.',
    questions: [
      {
        question: '¿Qué necesito tener listo para empezar?',
        answer:
          'Solo poder contarnos cómo trabajan hoy y qué les cuesta más. No hacen falta documentos técnicos: el mapa del proceso y la propuesta los preparamos nosotros.',
      },
      {
        question: '¿Puedo empezar con algo pequeño?',
        answer:
          'Sí. Trabajamos por fases, así que lo normal es empezar por la parte que más tiempo ahorra y ampliar cuando ya la estés usando.',
      },
    ],
    project: 'divinity',
  },
  {
    key: 'automatizacion',
    title: 'Automatización de procesos',
    problem: 'Tu equipo copia los mismos datos del correo al Excel y del Excel al sistema.',
    summary:
      'Conectamos tus herramientas, sincronizamos la información y convertimos reportes manuales en automáticos.',
    seo: {
      title: 'Automatización de procesos e integraciones | KiboCode',
      description:
        'Conectamos tus sistemas por API, sincronizamos datos y automatizamos reportes y tareas repetitivas para que tu equipo deje de copiar y pegar.',
    },
    lead:
      'Hacemos que tus herramientas se pasen la información entre ellas, para que nadie tenga que copiarla a mano.',
    includes: [
      'Integración por API entre facturación, inventario, ventas y otros sistemas',
      'Reportes que se generan y se envían solos',
      'Carga y validación de datos desde Excel o CSV',
      'Avisos cuando algo vence, falta o no cuadra',
    ],
    fits: [
      'Hay una tarea que se repite cada día o cada semana, siempre con los mismos pasos.',
      'Dos sistemas guardan el mismo dato y casi nunca coinciden.',
      'Los reportes llegan tarde porque alguien tiene que armarlos.',
    ],
    notFits:
      'Si la tarea ocurre pocas veces al año o cambia siempre, automatizarla suele costar más de lo que ahorra.',
    questions: [
      {
        question: '¿Tengo que cambiar los sistemas que ya uso?',
        answer:
          'No. La idea es conectarlos. Solo proponemos reemplazar uno cuando no permite integrarse o cuando mantenerlo cuesta más.',
      },
      {
        question: '¿Cuánto tarda una automatización?',
        answer:
          'Una automatización acotada suele tomar semanas. El plazo exacto queda en la propuesta, después de revisar los sistemas que hay que conectar.',
      },
    ],
    project: 'divinity',
  },
  {
    key: 'gestion',
    title: 'Sistemas de gestión',
    problem: 'Inventario, clientes y pagos repartidos en archivos y en la memoria de dos personas.',
    summary:
      'Un solo lugar para clientes, inventario, cobros y operación, con permisos por rol y datos al día.',
    seo: {
      title: 'Sistemas de gestión y CRM a medida | KiboCode',
      description:
        'Sistemas internos a medida para controlar clientes, inventario, pagos y operación, con permisos por rol, historial de cambios y reportes al día.',
    },
    lead:
      'Reunimos la operación en un sistema interno donde cada persona ve lo que necesita y los números están al día.',
    includes: [
      'Clientes, ventas y seguimiento (CRM)',
      'Inventario, pedidos y proveedores',
      'Cobros, saldos y cierre de caja',
      'Permisos por rol, historial de cambios y reportes',
    ],
    fits: [
      'Dependes de un Excel que solo entiende una persona.',
      'Te enteras de cómo va el mes cuando ya terminó.',
      'Tienes varias sedes o equipos y cada uno lleva su propio control.',
    ],
    notFits:
      'Si tu operación es estándar y un sistema comercial la cubre, adaptarte a él puede salirte mejor. Lo revisamos contigo antes de cotizar.',
    questions: [
      {
        question: '¿Se puede traer la información que tengo en Excel?',
        answer:
          'Sí, cuando está en el alcance del proyecto. Revisamos los archivos, corregimos duplicados contigo y cargamos los datos antes de poner el sistema en marcha.',
      },
      {
        question: '¿Quién puede ver cada dato?',
        answer:
          'Lo decides tú. Los permisos se definen por rol, de modo que cada persona accede solo a la parte que le corresponde.',
      },
    ],
    project: 'divinity',
  },
  {
    key: 'mantenimiento',
    title: 'Mantenimiento de computadores',
    /* Único servicio presencial. `cities` limita la zona en los datos para
       buscadores; `area` es lo que lee el visitante. */
    area: 'Solo en Pereira y Dosquebradas',
    cities: ['Pereira', 'Dosquebradas'],
    problem: 'Un equipo lento, que se calienta o que no enciende detiene el trabajo de todo el día.',
    summary:
      'Mantenimiento preventivo y correctivo de computadores de escritorio y portátiles.',
    seo: {
      title: 'Mantenimiento de computadores en Pereira y Dosquebradas',
      description:
        'Mantenimiento preventivo y correctivo de computadores y portátiles en Pereira y Dosquebradas: limpieza, revisión, diagnóstico de fallas y reparación.',
    },
    lead:
      'Mantenimiento preventivo y correctivo para que tus computadores funcionen bien y duren más.',
    groups: [
      {
        title: 'Mantenimiento preventivo',
        items: [
          'Limpieza interna y externa del equipo',
          'Revisión de temperatura, ventilación y pasta térmica',
          'Revisión del estado del disco y la memoria',
          'Actualización y optimización del sistema',
        ],
        note: 'Para equipos que funcionan y quieres que sigan así.',
      },
      {
        title: 'Mantenimiento correctivo',
        items: [
          'Diagnóstico de equipos que no encienden, se apagan o se bloquean',
          'Cambio de piezas dañadas, como disco, memoria o ventilador',
          'Reinstalación del sistema y los programas',
          'Eliminación de virus y programas no deseados',
        ],
        note: 'Para equipos que ya presentan una falla.',
      },
    ],
    questions: [
      {
        question: '¿En qué ciudades atienden?',
        answer:
          'Este servicio está disponible solo en Pereira y Dosquebradas, Risaralda. Nuestros servicios de software sí se prestan en remoto para cualquier lugar.',
      },
      {
        question: '¿Cada cuánto conviene un mantenimiento preventivo?',
        answer:
          'Como referencia, una o dos veces al año. Conviene hacerlo más seguido si el equipo pasa muchas horas encendido o está en un lugar con polvo.',
      },
      {
        question: '¿Puedo perder mis archivos?',
        answer:
          'Una limpieza no toca tus archivos. Si una reparación exige formatear o cambiar el disco, lo hablamos contigo antes para decidir qué hacer con tu información.',
      },
    ],
    contact: {
      title: 'Cuéntanos qué le pasa a tu equipo',
      label: 'Escribir por WhatsApp',
      message:
        'Hola KiboCode, necesito mantenimiento para un equipo. Estoy en (Pereira o Dosquebradas) y lo que le pasa es: ',
    },
  },
];

export const servicePage = {
  crumb: 'Servicios',
  includesTitle: 'Qué podemos construir',
  fitsTitle: 'Te conviene si…',
  notFitsTitle: 'Cuándo no te conviene',
  projectTitle: 'Un ejemplo nuestro',
  questionsTitle: 'Preguntas sobre este servicio',
  otherTitle: 'Otros servicios',
  readMore: 'Ver este servicio',
};
