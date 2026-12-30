/**
 * Ilustración de cada servicio. Explica la idea, no decora: la pieza que
 * encaja, los datos que viajan solos, la operación en un solo sitio y el
 * equipo revisado. No lleva cifras ni pantallas que parezcan reales; para eso
 * están las capturas de los proyectos.
 *
 * El dibujo se recorta para llenar su hueco, así que lo importante queda entre
 * x 90–550 e y 45–275. El movimiento vive en index.css (`.arte-*`).
 */
const VIOLET = '#6d28d9';
const BRAND = '#a855f7';
const LIGHT = '#d9bbff';
const NIGHT = '#1f1233';
const PALE = '#efe7fc';

const ART = {
  medida: { background: VIOLET, Drawing: Fitting },
  automatizacion: { background: NIGHT, Drawing: Flow },
  gestion: { background: '#dccbfa', Drawing: OnePlace },
  mantenimiento: { background: BRAND, Drawing: Repair },
};

export function ServiceArt({ service, className = '' }) {
  const { background, Drawing } = ART[service];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 320"
      preserveAspectRatio="xMidYMid slice"
      style={{ background }}
      className={`block w-full ${className}`}
    >
      <Drawing />
    </svg>
  );
}

/** A medida: la pieza que faltaba entra justo en su hueco. */
function Fitting() {
  return (
    <>
      <rect x="110" y="50" width="420" height="290" rx="14" fill="#fff" />
      <path d="M110 64a14 14 0 0 1 14-14h392a14 14 0 0 1 14 14v18H110z" fill={PALE} />
      <circle cx="130" cy="66" r="4.5" fill={LIGHT} />
      <circle cx="146" cy="66" r="4.5" fill={LIGHT} />
      <circle cx="162" cy="66" r="4.5" fill={LIGHT} />
      <rect x="130" y="102" width="112" height="72" rx="8" fill={PALE} />
      <rect x="130" y="188" width="112" height="86" rx="8" fill={LIGHT} />
      <rect x="256" y="216" width="254" height="58" rx="8" fill={PALE} />
      <rect x="400" y="102" width="110" height="100" rx="8" fill={PALE} />
      <rect
        x="257"
        y="103"
        width="128"
        height="98"
        rx="8"
        fill="none"
        stroke={VIOLET}
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <g className="arte-pieza">
        <rect x="256" y="102" width="130" height="100" rx="8" fill={NIGHT} />
        <path d="m300 153 15 15 29-32" fill="none" stroke={LIGHT} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

/** Automatización: correo, hoja y chat llegan solos al mismo informe. */
function Flow() {
  const lines = ['M168 80C250 80 236 160 292 160', 'M168 160h124', 'M168 240c82 0 68-80 124-80', 'M348 160h86'];

  return (
    <>
      <g fill="none" stroke={VIOLET} strokeWidth="3">
        {lines.map((line) => (
          <path key={line} d={line} />
        ))}
      </g>
      <g className="arte-flujo" fill="none" stroke={LIGHT} strokeWidth="5" strokeLinecap="round">
        {lines.map((line) => (
          <path key={line} d={line} />
        ))}
      </g>

      <g fill="#fff">
        <rect x="104" y="50" width="64" height="60" rx="12" />
        <rect x="104" y="130" width="64" height="60" rx="12" />
        <rect x="104" y="210" width="64" height="60" rx="12" />
      </g>
      <g fill="none" stroke={VIOLET} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M120 67h32v26h-32zM120 69l16 13 16-13" />
        <path d="M121 146h30v28h-30zM121 155h30M121 165h30M133 146v28" />
        <path d="M120 227h32v21h-18l-8 7v-7h-6z" />
      </g>

      <circle cx="320" cy="160" r="38" fill={BRAND} />
      <path d="m303 161 12 12 23-26" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="434" y="88" width="112" height="144" rx="12" fill="#fff" />
      <rect x="452" y="108" width="50" height="9" rx="4.5" fill={VIOLET} />
      <rect x="452" y="126" width="76" height="7" rx="3.5" fill={LIGHT} />
      <g fill={BRAND}>
        <rect x="452" y="184" width="14" height="28" rx="3" />
        <rect x="473" y="168" width="14" height="44" rx="3" />
        <rect x="494" y="176" width="14" height="36" rx="3" />
        <rect x="515" y="152" width="14" height="60" rx="3" />
      </g>
    </>
  );
}

/** Gestión: archivos sueltos detrás, una sola lista ordenada delante. */
function OnePlace() {
  const rows = [
    { y: 116, name: 96, state: BRAND },
    { y: 158, name: 74, state: LIGHT },
    { y: 200, name: 110, state: BRAND },
    { y: 242, name: 84, state: LIGHT },
  ];

  return (
    <>
      <g className="arte-sueltos" fill="#fff" fillOpacity="0.55">
        <rect x="96" y="76" width="150" height="110" rx="10" transform="rotate(-11 171 131)" />
        <rect x="396" y="70" width="150" height="110" rx="10" transform="rotate(10 471 125)" />
        <rect x="402" y="178" width="140" height="96" rx="10" transform="rotate(-7 472 226)" />
      </g>
      <rect x="168" y="46" width="304" height="240" rx="14" fill="#fff" />
      <path d="M168 60a14 14 0 0 1 14-14h276a14 14 0 0 1 14 14v32H168z" fill={NIGHT} />
      <rect x="188" y="62" width="86" height="12" rx="6" fill={LIGHT} />
      <circle cx="448" cy="68" r="9" fill={BRAND} />
      {rows.map((row) => (
        <g key={row.y}>
          <circle cx="202" cy={row.y + 8} r="12" fill={LIGHT} />
          <rect x="226" y={row.y - 1} width={row.name} height="8" rx="4" fill={NIGHT} />
          <rect x="226" y={row.y + 12} width="56" height="6" rx="3" fill="#dccbfa" />
          <rect x="400" y={row.y - 1} width="52" height="18" rx="9" fill={row.state} />
        </g>
      ))}
    </>
  );
}

/** Mantenimiento: el portátil abierto, con el ventilador y las piezas a la vista. */
function Repair() {
  return (
    <>
      <rect x="150" y="48" width="340" height="196" rx="16" fill={NIGHT} />
      <rect x="164" y="62" width="312" height="168" rx="6" fill="#fff" />
      <path d="M112 244h416l-16 26a12 12 0 0 1-10 6H138a12 12 0 0 1-10-6z" fill="#fff" />
      <path d="M278 244h84l-6 10h-72z" fill={LIGHT} />

      <circle cx="240" cy="146" r="56" fill={PALE} />
      <circle cx="240" cy="146" r="56" fill="none" stroke={VIOLET} strokeWidth="5" />
      <g className="arte-ventilador" fill={VIOLET}>
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d="M240 146c-5-17-3-34 10-44 13 9 11 28-10 44z"
            transform={`rotate(${angle} 240 146)`}
          />
        ))}
      </g>
      <circle cx="240" cy="146" r="10" fill={NIGHT} />

      {[92, 132, 172].map((y) => (
        <g key={y}>
          <circle cx="336" cy={y + 14} r="13" fill={VIOLET} />
          <path
            d={`m330 ${y + 14} 4.5 4.5 8-9`}
            fill="none"
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="362" y={y + 5} width="86" height="8" rx="4" fill={NIGHT} />
          <rect x="362" y={y + 19} width="58" height="6" rx="3" fill={LIGHT} />
        </g>
      ))}
    </>
  );
}
