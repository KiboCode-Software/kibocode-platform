/**
 * Guías: responden lo que se pregunta quien todavía no busca proveedor.
 *
 * Solo en español, que es donde está ese público. Cada una enlaza el servicio
 * con el que tiene que ver (`service`). Sin cifras de mercado ni precios que no
 * podamos sostener: si un dato cambia, se enlaza la fuente oficial.
 */
export const guidesPage = {
  crumb: 'Guías',
  title: 'Guías para decidir con criterio',
  subtitle:
    'Lo que explicamos a quien nos consulta antes de contratar, sin tecnicismos.',
  seo: {
    title: 'Guías de software, web y tecnología para negocios | KiboCode',
    description:
      'Guías claras para negocios: cuánto cuesta una página web, cómo recibir pagos en línea, chatbots de WhatsApp, software a medida y cuidado de computadores.',
  },
  readMore: 'Leer la guía',
  serviceTitle: 'El servicio relacionado',
  otherTitle: 'Otras guías',
  relatedTitle: 'Guías sobre este tema',
};

export const guides = [
  {
    key: 'guia-precio-web',
    service: 'web',
    title: '¿Cuánto cuesta una página web en Colombia?',
    summary: 'Qué hace subir o bajar el precio y qué pagos llegan después del desarrollo.',
    seo: {
      title: '¿Cuánto cuesta una página web en Colombia? | KiboCode',
      description:
        'De qué depende el precio de una página web en Colombia, qué se paga cada año además del desarrollo y qué preguntar antes de aceptar una cotización.',
    },
    intro:
      'No hay un precio único, y quien te lo dé sin preguntar nada está adivinando. Depende de cuántas páginas son, de si el diseño es propio y de lo que la web tenga que hacer además de mostrar información.',
    sections: [
      {
        title: 'Qué cambia el precio',
        list: [
          'El tipo de sitio. Una página informativa es más sencilla que una tienda con catálogo, pagos y pedidos.',
          'El diseño. Partir de una plantilla cuesta menos que diseñar desde cero.',
          'El contenido. Si ya tienes textos y fotos, hay menos trabajo.',
          'Las conexiones. Unir la web con tu inventario, tu facturación o tus reservas añade desarrollo.',
          'Los idiomas. Cada uno necesita sus propios textos y su propia revisión.',
        ],
      },
      {
        title: 'Lo que se paga después',
        paragraphs: [
          'El desarrollo se paga una vez, pero una web tiene gastos que se repiten. Pide que te los den por escrito desde el principio.',
        ],
        list: [
          'Dominio: el nombre de tu web. Se renueva cada año y debe quedar registrado a tu nombre.',
          'Alojamiento: el servidor donde vive la página. Se paga por mes o por año.',
          'Pasarela de pago: en una tienda, cobra una comisión por cada venta.',
          'Mantenimiento: actualizaciones, copias de seguridad y cambios. Puede ser mensual o por encargo.',
        ],
      },
      {
        title: 'Qué preguntar antes de aceptar una cotización',
        list: [
          '¿Qué páginas y funciones incluye, y cuáles no?',
          '¿El dominio y el código quedan a mi nombre?',
          '¿Cuántas rondas de cambios tengo?',
          '¿Podré editar textos e imágenes sin pagar cada vez?',
          '¿Está preparada para Google y para celulares?',
        ],
      },
      {
        title: 'Cómo gastar menos sin equivocarte',
        paragraphs: [
          'Empieza por lo que te trae clientes: qué ofreces, a quién, dónde estás y cómo escribirte. Las demás secciones pueden llegar cuando veas qué busca la gente.',
          'Desconfía de lo muy barato si el dominio no queda a tu nombre: el día que quieras cambiar de proveedor, puedes perder la dirección que ya conocen tus clientes.',
        ],
      },
    ],
  },
  {
    key: 'guia-pagos',
    service: 'tiendas',
    title: 'Cómo recibir pagos en línea en Colombia',
    summary: 'Qué es una pasarela, qué necesitas para abrirla y cómo elegir entre las que hay.',
    seo: {
      title: 'Cómo recibir pagos en línea en Colombia | KiboCode',
      description:
        'Qué es una pasarela de pago, qué necesitas para usar Wompi, Bold, Mercado Pago o PayU, en qué fijarte al elegir y qué debe cumplir tu tienda en línea.',
    },
    intro:
      'Para cobrar en tu web necesitas una pasarela de pago: la empresa que recibe el dinero del cliente, comprueba la operación y te lo entrega. En Colombia son conocidas Wompi, Bold, Mercado Pago y PayU.',
    sections: [
      {
        title: 'Dos formas de empezar',
        list: [
          'Enlace de pago: lo generas y lo envías por WhatsApp. No necesitas una web y sirve para vender pocas cosas o probar.',
          'Pago dentro de la tienda: el cliente elige, paga y el pedido queda registrado solo. Conviene cuando las ventas ya son frecuentes.',
        ],
      },
      {
        title: 'En qué fijarte al elegir',
        paragraphs: [
          'Las tarifas cambian, así que compáralas en la página de cada pasarela el día que vayas a decidir. Mira más que el porcentaje:',
        ],
        list: [
          'Qué medios acepta: tarjetas, PSE, Nequi, Daviplata o efectivo.',
          'Cuánto cobra por venta y si suma un valor fijo, que pesa mucho en compras pequeñas.',
          'Cuánto tarda en pasarte el dinero y a qué bancos.',
          'Qué documentos pide según seas persona natural o empresa.',
          'Qué pasa si un cliente reclama o pide una devolución.',
        ],
      },
      {
        title: 'Qué debe tener tu tienda',
        list: [
          'Precio total visible antes de pagar, con impuestos y envío.',
          'Datos de contacto y de quién vende.',
          'Política de cambios y devoluciones. En ventas a distancia, la Ley 1480 de 2011 da al comprador un derecho de retracto de cinco días hábiles, con algunas excepciones.',
          'Aviso de tratamiento de datos personales, por la Ley 1581 de 2012.',
        ],
      },
      {
        title: 'Seguridad básica',
        paragraphs: [
          'Los datos de la tarjeta deben escribirse en el formulario de la pasarela y nunca guardarse en tu web ni pedirse por chat. Y el pedido se confirma con el aviso que envía la pasarela, no con una captura de pantalla del cliente.',
        ],
      },
    ],
  },
  {
    key: 'guia-chatbot',
    service: 'chatbots',
    title: 'Cómo poner un chatbot en WhatsApp para tu negocio',
    summary: 'Qué necesitas, qué cobra WhatsApp y cuándo conviene más seguir a mano.',
    seo: {
      title: 'Cómo poner un chatbot en WhatsApp para tu negocio | KiboCode',
      description:
        'Qué diferencia hay entre WhatsApp Business y su API, qué necesitas para tener un chatbot, qué se paga y cómo evitar que responda mal a tus clientes.',
    },
    intro:
      'Un chatbot de WhatsApp contesta solo las preguntas repetidas y deja a tu equipo las conversaciones que valen la pena. Antes de contratarlo conviene saber cuál de las opciones de WhatsApp necesitas.',
    sections: [
      {
        title: 'La aplicación o la API',
        list: [
          'WhatsApp Business, la aplicación: es gratis y trae saludo, mensaje de ausencia y respuestas rápidas. A muchos negocios pequeños les basta.',
          'La plataforma de WhatsApp Business, o API: permite conectar un chatbot, tu catálogo o tu sistema de citas. Necesita desarrollo y Meta cobra por su uso.',
        ],
      },
      {
        title: 'Qué necesitas para empezar',
        list: [
          'Un número de teléfono para el negocio.',
          'Una cuenta de empresa en Meta. Pueden pedirte documentos para verificarla.',
          'La lista de preguntas que más te hacen, con la respuesta correcta.',
          'Alguien que atienda cuando el chatbot pase la conversación.',
        ],
      },
      {
        title: 'Qué se paga',
        paragraphs: [
          'Hay tres gastos posibles: el desarrollo, los mensajes de WhatsApp y, si usa inteligencia artificial, el proveedor de IA. Meta cobra según el tipo de mensaje y el país, y cambia sus reglas con frecuencia, así que revisa siempre su página oficial.',
        ],
        link: {
          url: 'https://whatsappbusiness.com/es-la/products/platform-pricing/?country=Colombia',
          label: 'Precios oficiales de WhatsApp para Colombia',
        },
      },
      {
        title: 'Cómo evitar que responda mal',
        list: [
          'Dale solo información que hayas revisado: precios, horarios, políticas.',
          'Que diga «no lo sé» y pase a una persona, en lugar de inventar.',
          'Avisa de que responde un asistente automático.',
          'Lee las conversaciones de las primeras semanas y corrige lo que falle.',
        ],
      },
      {
        title: 'Cuándo no lo necesitas',
        paragraphs: [
          'Si recibes pocos mensajes o cada cliente pide algo distinto, una persona atiende mejor. Empieza por las respuestas rápidas de la aplicación gratuita y mide cuánto tiempo te ahorran.',
        ],
      },
    ],
  },
  {
    key: 'guia-medida',
    service: 'medida',
    title: 'Software a medida o programa comercial: cómo elegir',
    summary: 'Cuándo basta con una suscripción y cuándo sale a cuenta construir el tuyo.',
    seo: {
      title: 'Software a medida o programa comercial: cómo elegir',
      description:
        'Ventajas y costos de un software a medida frente a uno comercial, señales de que necesitas el tuyo y qué dejar por escrito antes de contratarlo.',
    },
    intro:
      'Un programa comercial está listo hoy y cuesta poco al empezar. Uno a medida tarda más, pero se adapta a tu forma de trabajar y es tuyo. La mejor opción depende de cuánto se parezca tu operación a la de los demás.',
    sections: [
      {
        title: 'Te basta un programa comercial si…',
        list: [
          'Lo que necesitas es común: contabilidad, nómina, correo o una tienda sencilla.',
          'Puedes adaptar tu proceso al programa sin perder nada importante.',
          'Lo necesitas funcionando esta semana.',
        ],
      },
      {
        title: 'Conviene uno a medida si…',
        list: [
          'Tu forma de trabajar es lo que te diferencia.',
          'Pagas varias herramientas y aun así terminas en Excel.',
          'El costo por usuario crece cada vez que contratas a alguien.',
          'Necesitas que varios sistemas compartan información y ninguno lo permite.',
        ],
      },
      {
        title: 'Compara el costo de varios años',
        paragraphs: [
          'La suscripción parece más barata porque se reparte. Suma lo que pagarías en tres años, con todos los usuarios y complementos, y añade las horas que tu equipo dedica a lo que el programa no hace. Compáralo con el desarrollo más el alojamiento y el mantenimiento.',
        ],
      },
      {
        title: 'También hay un punto medio',
        paragraphs: [
          'Muchas veces no hace falta reemplazar nada. Se conservan los programas que funcionan y se construye solo la pieza que falta o la conexión entre ellos.',
        ],
      },
      {
        title: 'Qué dejar por escrito',
        list: [
          'Qué se construye y qué queda fuera.',
          'Precio, plazos y forma de pago por etapas.',
          'De quién es el código y cuándo se entrega.',
          'Cuánto dura el soporte y qué cubre.',
        ],
      },
    ],
  },
  {
    key: 'guia-excel',
    service: 'gestion',
    title: 'Cuándo dejar Excel y pasar a un sistema',
    summary: 'Señales de que tu hoja de cálculo se quedó pequeña y cómo cambiar sin perder datos.',
    seo: {
      title: 'Cuándo dejar Excel y pasar a un sistema | KiboCode',
      description:
        'Señales de que tu negocio ya no cabe en Excel, qué puede hacer un sistema de gestión y cómo pasar la información por etapas sin detener el trabajo.',
    },
    intro:
      'Excel es una gran herramienta y no hay que abandonarla por moda. El problema llega cuando varias personas dependen del mismo archivo y nadie está seguro de cuál es la versión buena.',
    sections: [
      {
        title: 'Señales de que se quedó pequeño',
        list: [
          'Hay archivos llamados «final», «final 2» y «este sí».',
          'Solo una persona entiende las fórmulas.',
          'El mismo dato se escribe en dos o tres sitios.',
          'No sabes quién cambió un número ni cuándo.',
          'Preparar el informe del mes toma días.',
        ],
      },
      {
        title: 'Qué gana tu negocio con un sistema',
        list: [
          'Todos ven la misma información al mismo tiempo.',
          'Cada persona entra con su cuenta y ve lo que le corresponde.',
          'Queda registro de los cambios.',
          'Los informes salen de los datos, sin armarlos a mano.',
        ],
      },
      {
        title: 'Cómo pasar sin detener el trabajo',
        list: [
          'Elige un solo proceso para empezar, el que más tiempo quita.',
          'Limpia los datos antes de moverlos: duplicados, nombres distintos, campos vacíos.',
          'Haz una copia de los archivos y guárdala.',
          'Usa los dos métodos en paralelo unos días y compara los resultados.',
          'Cuando coincidan, deja el archivo solo para consulta.',
        ],
      },
      {
        title: 'Cuándo quedarte en Excel',
        paragraphs: [
          'Si lo usa una sola persona, los datos son pocos y nadie más depende de ellos, sigue con él. Ordenar mejor el archivo cuesta menos que cualquier sistema.',
        ],
      },
    ],
  },
  {
    key: 'guia-mantenimiento',
    service: 'mantenimiento',
    title: '¿Cada cuánto hacer mantenimiento a un computador?',
    summary: 'Una referencia sencilla, las señales de alerta y lo que puedes hacer tú mismo.',
    seo: {
      title: '¿Cada cuánto hacer mantenimiento a un computador? | KiboCode',
      description:
        'Cada cuánto conviene el mantenimiento preventivo de un computador o portátil, qué señales indican una falla y qué cuidados puedes hacer en casa.',
    },
    intro:
      'Como referencia, una o dos veces al año. Conviene acortar el plazo si el equipo pasa muchas horas encendido, está cerca del suelo o hay polvo, humo o mascotas.',
    sections: [
      {
        title: 'Señales de que no debe esperar',
        list: [
          'El ventilador suena más fuerte o no se detiene.',
          'Se calienta mucho o se apaga solo.',
          'Tarda en encender o en abrir programas que antes abría rápido.',
          'Aparecen ruidos del disco, pantallas azules o archivos dañados.',
        ],
        after:
          'Si oyes ruidos en el disco o pierdes archivos, copia primero lo importante y no lo sigas usando.',
      },
      {
        title: 'Preventivo o correctivo',
        paragraphs: [
          'El preventivo se hace cuando el equipo funciona: limpieza, temperatura, estado del disco y actualizaciones. El correctivo llega cuando ya hay una falla: diagnóstico, cambio de piezas o reinstalación del sistema.',
        ],
      },
      {
        title: 'Lo que puedes hacer tú',
        list: [
          'Usarlo sobre una superficie dura, sin tapar las rejillas.',
          'Reiniciarlo con frecuencia y dejar que instale las actualizaciones.',
          'Dejar espacio libre en el disco.',
          'Copiar tus archivos importantes en otro lugar.',
          'Desinstalar los programas que ya no usas.',
        ],
      },
      {
        title: 'Cuándo dejarlo en manos de un técnico',
        paragraphs: [
          'Abrir el equipo, cambiar la pasta térmica o recuperar un sistema que no enciende puede causar más daños si no se tiene práctica. Un portátil es más delicado que uno de escritorio.',
        ],
      },
    ],
  },
];
