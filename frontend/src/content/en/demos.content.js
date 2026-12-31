/** Demos in English. See ../demos.content.js: they must always read as fictional. */
export const demosContent = {
  id: 'demos',
  title: 'Demos you can try',
  subtitle:
    'These are made-up businesses, not clients of ours. Go in, book and order freely: nothing is real, and you get to see how yours could work. The demos are in Spanish.',
  label: 'Demo',
};

export const demos = [
  {
    key: 'restaurante',
    name: 'Balcón del Yarumo',
    category: 'Restaurant with cabins',
    summary:
      'A menu with photos, a 3D tour, and table and cabin bookings. At the table, guests scan a QR code, order from their phone and the kitchen sees it instantly.',
    shot: { file: 'demo-restaurante', alt: 'Balcón del Yarumo home page: the name in large letters over a misty valley.' },
    links: [
      { url: 'https://restaurante.kibocode.lat', label: 'Open the website' },
      { url: 'https://restaurante.kibocode.lat/cocina', label: 'See the kitchen' },
      { url: 'https://restaurante.kibocode.lat/panel', label: 'See the bookings' },
    ],
  },
  {
    key: 'clinica',
    name: 'Muelario',
    category: 'Dental clinic',
    summary:
      'Patients see each professional’s free times and request an appointment without calling. The clinic receives it in its schedule.',
    shot: { file: 'demo-clinica', alt: 'Muelario home page with the three soonest free appointments and a row of teeth in 3D.' },
    links: [
      { url: 'https://clinica.kibocode.lat', label: 'Open the website' },
      { url: 'https://clinica.kibocode.lat/panel', label: 'See the schedule' },
    ],
  },
  {
    key: 'muebles',
    name: 'Garlopa y Nogal',
    category: 'Made-to-measure furniture shop',
    summary:
      'Customers change the size and the wood, and see the drawing and the price right away. The workshop tracks each order on a board.',
    shot: { file: 'demo-muebles', alt: 'Garlopa y Nogal shop: a dining table inside a room drawn to scale, with its measurements, the three woods and the price.' },
    links: [
      { url: 'https://muebles.kibocode.lat', label: 'Open the shop' },
      { url: 'https://muebles.kibocode.lat/panel', label: 'See the orders' },
    ],
  },
];
