/**
 * Servicios. El resumen sale en la portada y el resto en la página propia de
 * cada servicio, que es la que responde a quien busca eso en concreto.
 */
export const services = [
  {
    key: 'medida',
    title: 'Desarrollo de software a medida',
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
    key: 'web',
    title: 'Páginas web y tiendas en línea',
    summary:
      'Páginas para mostrar tu negocio y tiendas para vender en línea, con pagos y presencia en Google.',
    seo: {
      title: 'Páginas web y tiendas en línea para negocios | KiboCode',
      description:
        'Diseñamos páginas web y tiendas en línea con pagos por Wompi, Bold, Mercado Pago o PayU. También trabajamos tu SEO y tu ficha de Google Maps.',
    },
    lead:
      'Creamos tu página o tu tienda, la conectamos con tus pagos y la preparamos para que te encuentren en Google.',
    groups: [
      {
        title: 'Páginas web',
        note: 'Para que te conozcan y te escriban.',
        items: [
          'Diseño propio, adaptado al celular',
          'Botón de WhatsApp y formulario de contacto',
          'Una página por cada servicio que ofreces',
        ],
      },
      {
        title: 'Tiendas en línea',
        note: 'Para vender sin depender de los mensajes.',
        items: [
          'Catálogo, carrito y pedidos',
          'Pagos con Wompi, Bold, Mercado Pago o PayU',
          'Panel para cambiar productos y precios',
        ],
      },
      {
        title: 'Presencia en Google',
        note: 'Para que te encuentre quien ya está buscando.',
        items: [
          'SEO: estructura, textos y velocidad',
          'Ficha de tu negocio en Google Maps',
          'Alta y seguimiento en Google Search Console',
        ],
      },
      {
        title: 'Mantenimiento de tu web',
        note: 'También si la hizo otra persona.',
        items: [
          'Actualizaciones y copias de seguridad',
          'Corrección de errores',
          'Cambios de textos, imágenes y secciones',
        ],
      },
    ],
    questions: [
      {
        question: '¿Qué necesito para empezar?',
        answer:
          'Contarnos qué vendes y a quién. Si tienes logo, fotos y textos, los usamos; si no, definimos contigo qué hace falta y queda claro en la propuesta.',
      },
      {
        question: '¿Garantizan el primer lugar en Google?',
        answer:
          'No, y nadie puede garantizarlo: la posición la decide Google. Lo que sí hacemos es dejar la página bien construida y trabajar las búsquedas que te interesan.',
      },
      {
        question: '¿Hay costos aparte del desarrollo?',
        answer:
          'Sí. El dominio, el alojamiento y la comisión de la pasarela de pago los cobra cada proveedor. Te los explicamos antes de empezar.',
      },
    ],
  },
  {
    key: 'apps',
    title: 'Aplicaciones Android y de escritorio',
    summary:
      'Aplicaciones para el celular de tu equipo o tus clientes, y programas para el computador.',
    seo: {
      title: 'Desarrollo de apps Android y de escritorio | KiboCode',
      description:
        'Desarrollamos aplicaciones para Android y programas de escritorio a la medida de tu negocio, conectados con los sistemas que ya usas.',
    },
    lead:
      'Desarrollamos la aplicación que tu equipo o tus clientes van a usar, en el celular o en el computador.',
    includes: [
      'Aplicaciones Android para clientes o para equipos en campo',
      'Programas de escritorio que funcionan sin conexión',
      'Conexión con tu sistema, tu tienda o tu base de datos',
      'Uso de la cámara, la ubicación o las notificaciones del celular',
    ],
    fits: [
      'Tu equipo trabaja en la calle y anota en papel lo que después alguien digita.',
      'Necesitas seguir trabajando cuando se va el internet.',
      'La aplicación se va a usar a diario, no una vez al mes.',
    ],
    notFits:
      'Si solo quieres mostrar información o recibir pedidos de vez en cuando, una página web cuesta menos y nadie tiene que instalar nada.',
    questions: [
      {
        question: '¿También hacen aplicaciones para iPhone?',
        answer:
          'Por ahora no: desarrollamos para Android y para computador. Si necesitas llegar también a iPhone, una plataforma web funciona en cualquier celular.',
      },
      {
        question: '¿La publican en Google Play?',
        answer:
          'Podemos encargarnos cuando está en el alcance. La cuenta queda a tu nombre y Google revisa cada aplicación antes de aprobarla.',
      },
    ],
    project: 'nucleo',
  },
  {
    key: 'chatbots',
    title: 'Chatbots y asistentes con IA',
    summary:
      'Atienden por WhatsApp o en tu web, y responden con la información de tu empresa.',
    seo: {
      title: 'Chatbots para WhatsApp y web con IA | KiboCode',
      description:
        'Creamos chatbots para WhatsApp y páginas web, y asistentes con IA que responden con la información de tu empresa y pasan a una persona si hace falta.',
    },
    lead:
      'Creamos asistentes que responden las preguntas de siempre y le pasan a tu equipo las conversaciones que necesitan a una persona.',
    includes: [
      'Chatbot para WhatsApp o para tu página web',
      'Asistentes que responden con tus documentos, precios y políticas',
      'Toma de datos, pedidos o solicitudes de cita',
      'Paso a una persona cuando el asistente no sabe la respuesta',
    ],
    fits: [
      'Respondes las mismas preguntas todos los días.',
      'Te escriben fuera de horario y contestas cuando ya compraron en otro lado.',
      'Tu equipo pierde tiempo buscando información en documentos internos.',
    ],
    notFits:
      'Si recibes pocos mensajes o cada caso es distinto, te conviene más seguir atendiendo en persona.',
    questions: [
      {
        question: '¿El asistente puede equivocarse?',
        answer:
          'Sí, como cualquier sistema con IA. Por eso limitamos sus respuestas a la información que apruebas, lo probamos con preguntas reales y dejamos a mano el paso a una persona.',
      },
      {
        question: '¿Hay costos mensuales?',
        answer:
          'Puede haberlos: WhatsApp y los proveedores de IA cobran según el uso. Los estimamos contigo antes de empezar, según cuántos mensajes recibes.',
      },
    ],
  },
  {
    key: 'automatizacion',
    title: 'Automatización de procesos',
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
    /* Servicio presencial, igual que `soporte`. `cities` limita la zona en los datos para
       buscadores; `area` es lo que lee el visitante. */
    area: 'Solo en Pereira y Dosquebradas',
    cities: ['Pereira', 'Dosquebradas'],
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
  {
    key: 'soporte',
    title: 'Soporte técnico mensual para empresas',
    area: 'Solo en Pereira y Dosquebradas',
    cities: ['Pereira', 'Dosquebradas'],
    summary:
      'Un plan mensual para que los computadores de tu empresa estén al día y tengas a quién llamar.',
    seo: {
      title: 'Soporte técnico para empresas en Pereira y Dosquebradas',
      description:
        'Soporte técnico mensual para empresas en Pereira y Dosquebradas: mantenimiento de computadores, atención de fallas y ayuda a tu equipo de trabajo.',
    },
    lead:
      'Nos encargamos de los computadores de tu empresa cada mes, para que una falla no detenga el trabajo.',
    groups: [
      {
        title: 'Qué cubre el plan',
        note: 'El detalle se ajusta a tu empresa y queda por escrito.',
        items: [
          'Mantenimiento preventivo programado',
          'Diagnóstico y atención de fallas',
          'Instalación y actualización de programas',
          'Ayuda a tu equipo con los problemas del día a día',
        ],
      },
      {
        title: 'Te conviene si…',
        note: 'Pensado para empresas sin área de sistemas.',
        items: [
          'Cuando un equipo falla, no sabes a quién llamar.',
          'El trabajo de varias personas depende de sus computadores.',
          'Prefieres un valor mensual a pagar cada urgencia por separado.',
        ],
      },
    ],
    questions: [
      {
        question: '¿En qué ciudades está disponible?',
        answer:
          'Solo en Pereira y Dosquebradas, Risaralda. Los servicios de software sí los prestamos en remoto para cualquier lugar.',
      },
      {
        question: '¿De qué depende el precio?',
        answer:
          'De cuántos equipos tienes, en qué estado están y qué quieres incluir. Lo revisamos contigo y te damos un valor mensual antes de empezar.',
      },
      {
        question: 'Solo necesito arreglar un equipo, ¿tengo que pagar un plan?',
        answer:
          'No. Para un caso puntual está nuestro servicio de mantenimiento de computadores.',
      },
    ],
    contact: {
      title: 'Cuéntanos cuántos equipos tiene tu empresa',
      label: 'Escribir por WhatsApp',
      message:
        'Hola KiboCode, quiero información del soporte técnico mensual. Mi empresa está en (Pereira o Dosquebradas) y el número de equipos es: ',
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
