/**
 * Casos de proyecto.
 *
 * Solo hechos comprobables en el propio producto: nada de cifras de clientes
 * ni resultados que no podamos demostrar. Las capturas de Divinity usan un
 * gimnasio inventado; ninguna muestra datos de personas reales.
 */
export const projects = [
  {
    key: 'divinity',
    name: 'Divinity',
    category: 'Plataforma web para gimnasios',
    summary:
      'Socios, cobros, control de acceso, clases y reportes de un gimnasio en un solo sistema, para una o varias sedes.',
    seo: {
      title: 'Divinity: software de gestión para gimnasios | KiboCode',
      description:
        'Caso de proyecto: una plataforma web para gimnasios con socios, cobros, control de acceso, clases, varias sedes y portal del socio. Desarrollada por KiboCode.',
    },
    problem: {
      title: 'La recepción no puede parar para buscar en un cuaderno',
      paragraphs: [
        'En un gimnasio, casi todo pasa en el mostrador: alguien entra, alguien renueva, alguien pregunta cuánto debe. Cuando los pagos están en una hoja de cálculo y los vencimientos en la memoria de una persona, se cuelan membresías vencidas y la caja no cuadra.',
      ],
    },
    solution: {
      title: 'Un solo buscador para atender a cada socio',
      paragraphs: [
        'La persona de recepción busca por nombre, documento o carné y ve al instante si la membresía está al día. Desde ahí registra la entrada, cobra o vende. Si la membresía venció, el sistema lo avisa y ofrece cobrarla en el momento.',
        'Cada gimnasio decide qué módulos usa, y cada trabajador ve solo lo que su rol permite.',
      ],
    },
    features: [
      {
        title: 'Cobros y saldos',
        text: 'Renovaciones, abonos parciales, recibos en PDF y cierre de caja. Un pago mal registrado se anula con motivo, nunca se borra.',
      },
      {
        title: 'Control de acceso',
        text: 'Entrada por carné, código o búsqueda. Una membresía vencida se bloquea o se avisa, según lo que decida el gimnasio.',
      },
      {
        title: 'Clases y cupos',
        text: 'Calendario semanal con instructores, inscritos y cupo de cada sesión.',
      },
      {
        title: 'Varias sedes',
        text: 'Entradas, pagos y reportes por sede o de todo el negocio.',
      },
      {
        title: 'Portal del socio',
        text: 'Cada socio consulta su membresía, sus pagos y sus clases desde el celular.',
      },
      {
        title: 'Permisos y auditoría',
        text: 'Acciones por rol y registro de quién hizo cada cambio delicado.',
      },
    ],
    shots: [
      { file: 'divinity-panel', alt: 'Panel de Divinity con accesos rápidos, resumen del día y membresías por vencer.' },
      { file: 'divinity-clases', alt: 'Calendario semanal de clases de Divinity con los inscritos y el cupo de cada una.' },
      { file: 'divinity-pagos', alt: 'Pantalla de pagos de Divinity con las membresías vencidas y por vencer.' },
      { file: 'divinity-asistencia', alt: 'Registro de entradas de Divinity por carné, nombre o rostro.' },
    ],
    shotNote: 'Capturas con datos de demostración.',
    facts: [
      { label: 'Tipo', value: 'Plataforma web para varias empresas' },
      { label: 'Tecnología', value: 'Django, React, TypeScript y PostgreSQL' },
      { label: 'Nuestro papel', value: 'Diseño, desarrollo y pruebas' },
    ],
    link: null,
    schema: { type: 'WebApplication', category: 'BusinessApplication', os: 'Web' },
  },
  {
    key: 'nucleo',
    name: 'Núcleo',
    category: 'Aplicación de escritorio para Windows',
    summary:
      'Tareas, entregas, notas y bloques de enfoque en una aplicación que funciona sin conexión y guarda todo en tu equipo.',
    seo: {
      title: 'Núcleo: app de productividad para Windows | KiboCode',
      description:
        'Caso de proyecto: una aplicación de escritorio gratuita para organizar trabajo y estudio en Windows, sin cuenta ni conexión. Desarrollada por KiboCode.',
    },
    problem: {
      title: 'Organizarse no debería exigir otra cuenta más',
      paragraphs: [
        'Las tareas quedan en una aplicación, las fechas en otra y los apuntes en un archivo suelto. Casi todas piden registrarse y guardan la información en servidores ajenos.',
      ],
    },
    solution: {
      title: 'Todo en tu equipo, listo al abrir',
      paragraphs: [
        'Núcleo reúne la jornada en un solo lugar y tiene dos modos: Desarrollo, para quien programa, y Estudio, para quien tiene parciales y entregas. No pide cuenta, no usa servidores y funciona sin internet.',
      ],
    },
    features: [
      { title: 'Entregas y notas', text: 'Fechas límite en una línea de tiempo y promedio ponderado por materia.' },
      { title: 'Bloques de enfoque', text: 'Un temporizador ligado a la tarea en la que estás trabajando.' },
      { title: 'Bloqueos técnicos', text: 'Un tablero para los problemas pendientes y cómo se resolvieron.' },
      { title: 'Repaso espaciado', text: 'Los apuntes vuelven a aparecer cuando toca repasarlos.' },
      { title: 'Reportes', text: 'Exporta lo hecho en PDF, Markdown o CSV.' },
      { title: 'Privacidad', text: 'Acceso con Windows Hello, copias diarias y exportaciones cifradas.' },
    ],
    shots: [
      { file: 'nucleo-entregas', alt: 'Núcleo muestra la próxima entrega y las siguientes en una línea de tiempo.' },
      { file: 'nucleo-notas', alt: 'Promedios por materia en Núcleo, con lo que falta para aprobar.' },
      { file: 'nucleo-bloqueos', alt: 'Tablero de bloqueos técnicos de Núcleo: pendiente, escalado y resuelto.' },
      { file: 'nucleo-enfoque', alt: 'Temporizador de enfoque de Núcleo ligado a una tarea.' },
    ],
    facts: [
      { label: 'Tipo', value: 'Aplicación de escritorio, Windows 10 y 11' },
      { label: 'Precio', value: 'Gratis' },
      { label: 'Nuestro papel', value: 'Idea, diseño y desarrollo' },
    ],
    link: { url: 'https://nucleo.kibocode.lat', label: 'Descargar Núcleo' },
    schema: { type: 'SoftwareApplication', category: 'BusinessApplication', os: 'Windows 10, Windows 11', free: true },
  },
  {
    key: 'simulador',
    name: 'Centro de Práctica Psicológica',
    category: 'Simulador web para formación',
    summary:
      'Estudiantes de psicología practican una consulta completa con pacientes simulados y reciben una evaluación por competencias.',
    seo: {
      title: 'Simulador de práctica en psicología | KiboCode',
      description:
        'Caso de proyecto: un simulador web donde estudiantes de psicología practican entrevista, evaluación del riesgo y plan con 28 casos. Desarrollado por KiboCode.',
    },
    problem: {
      title: 'La primera consulta no debería ser la primera práctica',
      paragraphs: [
        'Quien estudia psicología necesita ensayar una entrevista antes de sentarse frente a una persona real. Los juegos de rol en clase ayudan, pero son difíciles de repetir y de evaluar igual para todos.',
      ],
    },
    solution: {
      title: 'Un centro donde equivocarse no le hace daño a nadie',
      paragraphs: [
        'El estudiante entra a una recepción, elige paciente y recorre la consulta completa: llegada, entrevista, evaluación del riesgo, formulación y plan. Al terminar, la revisión explica qué hizo bien y qué le faltó.',
        'Cada paciente vuelve en sesiones de control, y su estado depende de lo que se decidió antes. Complementa la práctica supervisada; no la reemplaza.',
      ],
    },
    features: [
      { title: '28 casos', text: 'Cuatro por cada una de las siete especialidades, con tres niveles de dificultad.' },
      { title: 'Evaluación por competencias', text: 'Entrevista, riesgo, formulación, plan y manejo del tiempo.' },
      { title: 'Proceso de tres sesiones', text: 'El paciente mejora, sigue igual o empeora según las decisiones tomadas.' },
      { title: 'Panel docente', text: 'Sesiones terminadas y exportación en CSV.' },
      { title: 'Conversación con IA', text: 'Opcional: el simulador funciona completo sin ella.' },
      { title: 'Para cualquier equipo', text: 'Se usa desde el navegador, también en el celular.' },
    ],
    shots: [
      { file: 'simulador-recepcion', alt: 'Recepción ilustrada del simulador con cuatro pacientes esperando.' },
      { file: 'simulador-agenda', alt: 'Agenda de citas del simulador con el expediente de cada paciente.' },
    ],
    facts: [
      { label: 'Tipo', value: 'Aplicación web educativa' },
      { label: 'Tecnología', value: 'React y TypeScript' },
      { label: 'Nuestro papel', value: 'Diseño, desarrollo y pruebas' },
    ],
    link: { url: 'https://psico-sim.vercel.app', label: 'Abrir el simulador' },
    schema: { type: 'WebApplication', category: 'EducationalApplication', os: 'Web' },
  },
];

/** Textos comunes de la página de un caso. */
export const projectPage = {
  crumb: 'Proyectos',
  factsTitle: 'Ficha del proyecto',
  featuresTitle: 'Qué hace',
  galleryTitle: 'Así se ve',
  otherTitle: 'Otros proyectos',
  readMore: 'Ver el proyecto',
};
