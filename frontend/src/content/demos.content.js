/**
 * Demostraciones: webs de negocios inventados que se pueden probar.
 *
 * No son clientes ni productos, y por eso van aparte de `projects`. Cada una
 * vive en su propio repositorio y dirección. El texto debe decir siempre que
 * son ficticias.
 */
export const demosContent = {
  id: 'demostraciones',
  title: 'Demostraciones que puedes probar',
  subtitle:
    'Son negocios inventados, no clientes nuestros. Entra, reserva y pide sin miedo: nada es real, y así ves cómo podría funcionar el tuyo.',
  label: 'Demostración',
};

export const demos = [
  {
    key: 'restaurante',
    name: 'Balcón del Yarumo',
    category: 'Restaurante con cabañas',
    summary:
      'Carta con fotos, recorrido en 3D y reservas de mesas y cabañas. En la mesa, el cliente escanea un código QR, pide desde el celular y la cocina lo ve al instante.',
    shot: { file: 'demo-restaurante', alt: 'Portada de Balcón del Yarumo: el nombre en letras grandes sobre un valle con neblina.' },
    links: [
      { url: 'https://restaurante.kibocode.lat', label: 'Abrir la web' },
      { url: 'https://restaurante.kibocode.lat/cocina', label: 'Ver la cocina' },
      { url: 'https://restaurante.kibocode.lat/panel', label: 'Ver las reservas' },
    ],
  },
  {
    key: 'clinica',
    name: 'Muelario',
    category: 'Clínica odontológica',
    summary:
      'El paciente ve las horas libres de cada profesional y pide su cita sin llamar. La clínica la recibe en su agenda.',
    shot: { file: 'demo-clinica', alt: 'Portada de Muelario con las tres citas libres más próximas y una hilera de dientes en 3D.' },
    links: [
      { url: 'https://clinica.kibocode.lat', label: 'Abrir la web' },
      { url: 'https://clinica.kibocode.lat/panel', label: 'Ver la agenda' },
    ],
  },
  {
    key: 'muebles',
    name: 'Garlopa y Nogal',
    category: 'Tienda de muebles a medida',
    summary:
      'El cliente cambia las medidas y la madera, y ve el dibujo y el precio al momento. El taller sigue cada pedido en un tablero.',
    shot: { file: 'demo-muebles', alt: 'Tienda de Garlopa y Nogal: una mesa de comedor dentro de un cuarto a escala, con sus medidas, las tres maderas y el precio.' },
    links: [
      { url: 'https://muebles.kibocode.lat', label: 'Abrir la tienda' },
      { url: 'https://muebles.kibocode.lat/panel', label: 'Ver los pedidos' },
    ],
  },
];
