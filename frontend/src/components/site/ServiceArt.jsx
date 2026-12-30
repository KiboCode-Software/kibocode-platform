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
  web: { background: '#dccbfa', Drawing: Storefront },
  tiendas: { background: '#dccbfa', Drawing: Storefront },
  seo: { background: NIGHT, Drawing: SearchResults },
  pereira: { background: BRAND, Drawing: TwoCities },
  apps: { background: BRAND, Drawing: TwoScreens },
  chatbots: { background: NIGHT, Drawing: Conversation },
  automatizacion: { background: NIGHT, Drawing: Flow },
  gestion: { background: '#dccbfa', Drawing: OnePlace },
  mantenimiento: { background: BRAND, Drawing: Repair },
  soporte: { background: VIOLET, Drawing: Calendar },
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

/** Web y tienda: el escaparate con su toldo, dentro del navegador. */
function Storefront() {
  const stripes = [0, 1, 2, 3, 4, 5, 6];

  return (
    <>
      <rect x="120" y="46" width="400" height="300" rx="14" fill="#fff" />
      <path d="M120 60a14 14 0 0 1 14-14h372a14 14 0 0 1 14 14v18H120z" fill={NIGHT} />
      <rect x="140" y="57" width="150" height="10" rx="5" fill={VIOLET} />
      {stripes.map((index) => (
        <path
          key={index}
          d={`M${148 + index * 49.2} 96h49.200v26a24.6 24.6 0 0 1-49.2 0z`}
          fill={index % 2 ? LIGHT : VIOLET}
        />
      ))}
      {[148, 268, 388].map((x, index) => (
        <g key={x} className={index === 1 ? 'arte-producto' : undefined}>
          <rect x={x} y="166" width="104" height="112" rx="10" fill={index === 1 ? NIGHT : PALE} />
          <rect x={x + 14} y="222" width="52" height="8" rx="4" fill={index === 1 ? '#fff' : NIGHT} />
          <rect x={x + 14} y="240" width="76" height="24" rx="7" fill={index === 1 ? BRAND : LIGHT} />
        </g>
      ))}
      <circle cx="200" cy="194" r="15" fill={BRAND} />
      <path d="M305 209v-24h30v24zM312 185a8 8 0 0 1 16 0" fill="none" stroke={LIGHT} strokeWidth="5" strokeLinejoin="round" />
      <path d="m440 178 16 30h-32z" fill={VIOLET} />
    </>
  );
}

/** Aplicaciones: la misma lista en el computador y en el celular. */
function TwoScreens() {
  return (
    <>
      <rect x="104" y="58" width="330" height="204" rx="14" fill="#fff" />
      <path d="M104 72a14 14 0 0 1 14-14h54v204h-54a14 14 0 0 1-14-14z" fill={NIGHT} />
      {[84, 112, 140].map((y) => (
        <rect key={y} x="122" y={y} width="32" height="10" rx="5" fill={y === 84 ? BRAND : VIOLET} />
      ))}
      {[84, 128, 172, 216].map((y) => (
        <g key={y}>
          <rect x="192" y={y} width="22" height="22" rx="6" fill={LIGHT} />
          <rect x="226" y={y + 2} width="96" height="8" rx="4" fill={NIGHT} />
          <rect x="226" y={y + 15} width="62" height="6" rx="3" fill={LIGHT} />
        </g>
      ))}
      <g className="arte-celular">
        <rect x="392" y="46" width="138" height="232" rx="24" fill={NIGHT} />
        <rect x="402" y="56" width="118" height="212" rx="15" fill="#fff" />
        <rect x="443" y="64" width="36" height="7" rx="3.5" fill={NIGHT} />
        {[88, 128, 168].map((y) => (
          <g key={y}>
            <rect x="414" y={y} width="22" height="22" rx="6" fill={LIGHT} />
            <rect x="444" y={y + 2} width="60" height="8" rx="4" fill={NIGHT} />
            <rect x="444" y={y + 15} width="40" height="6" rx="3" fill={LIGHT} />
          </g>
        ))}
        <rect x="414" y="222" width="94" height="30" rx="9" fill={VIOLET} />
        <path d="m452 237 7 7 13-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

/** Chatbots: llega una pregunta y el asistente contesta con un documento. */
function Conversation() {
  return (
    <>
      <path d="M118 62h196a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H140l-24 20v-20a14 14 0 0 1-14-14V78a16 16 0 0 1 16-16z" fill="#fff" />
      <rect x="124" y="82" width="162" height="9" rx="4.5" fill={NIGHT} />
      <rect x="124" y="103" width="104" height="9" rx="4.5" fill={LIGHT} />

      <path d="M282 160h196a16 16 0 0 1 16 16v66a16 16 0 0 1-16 16H282a16 16 0 0 1-16-16v-66a16 16 0 0 1 16-16z" fill={VIOLET} />
      <rect x="284" y="178" width="46" height="62" rx="6" fill="#fff" />
      <rect x="292" y="190" width="30" height="6" rx="3" fill={BRAND} />
      <rect x="292" y="203" width="22" height="5" rx="2.5" fill={LIGHT} />
      <rect x="292" y="214" width="26" height="5" rx="2.5" fill={LIGHT} />
      <rect x="348" y="184" width="124" height="9" rx="4.5" fill="#fff" />
      <rect x="348" y="205" width="92" height="9" rx="4.5" fill={LIGHT} />
      <rect x="348" y="226" width="108" height="9" rx="4.5" fill={LIGHT} />

      <path d="M527 172v-16" stroke={LIGHT} strokeWidth="4" strokeLinecap="round" />
      <circle cx="527" cy="152" r="6" fill={BRAND} />
      <rect x="504" y="172" width="46" height="40" rx="13" fill={LIGHT} />
      <circle cx="518" cy="191" r="4.5" fill={NIGHT} />
      <circle cx="536" cy="191" r="4.5" fill={NIGHT} />

      <g className="arte-escribiendo" fill={LIGHT}>
        <circle cx="124" cy="222" r="8" />
        <circle cx="150" cy="222" r="8" />
        <circle cx="176" cy="222" r="8" />
      </g>
    </>
  );
}

/** Soporte mensual: el calendario con las visitas hechas y la siguiente. */
function Calendar() {
  const days = Array.from({ length: 20 }, (_, index) => ({
    x: 176 + (index % 5) * 60,
    y: 124 + Math.floor(index / 5) * 38,
    index,
  }));

  return (
    <>
      <rect x="150" y="50" width="340" height="230" rx="16" fill="#fff" />
      <path d="M150 66a16 16 0 0 1 16-16h308a16 16 0 0 1 16 16v38H150z" fill={NIGHT} />
      <rect x="176" y="72" width="104" height="11" rx="5.5" fill={LIGHT} />
      <path d="M212 38v26M428 38v26" stroke={LIGHT} strokeWidth="9" strokeLinecap="round" />
      {days.map(({ x, y, index }) => {
        const done = index === 1 || index === 8;
        const next = index === 17;
        return (
          <g key={index} className={next ? 'arte-visita' : undefined}>
            <rect x={x} y={y} width="48" height="28" rx="7" fill={done ? VIOLET : next ? BRAND : PALE} />
            {done && (
              <path
                d={`m${x + 16} ${y + 14} 6 6 11-12`}
                fill="none"
                stroke="#fff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {next && <circle cx={x + 24} cy={y + 14} r="5" fill="#fff" />}
          </g>
        );
      })}
    </>
  );
}

/** Posicionamiento: la búsqueda, los resultados y el mapa con el negocio. */
function SearchResults() {
  return (
    <>
      <rect x="112" y="48" width="416" height="44" rx="22" fill="#fff" />
      <circle cx="140" cy="68" r="8" fill="none" stroke={VIOLET} strokeWidth="4" />
      <path d="m146 74 7 7" stroke={VIOLET} strokeWidth="4" strokeLinecap="round" />
      <rect x="168" y="65" width="150" height="10" rx="5" fill={NIGHT} />

      <g className="arte-producto">
        <rect x="112" y="108" width="250" height="76" rx="12" fill="#fff" />
        <rect x="130" y="126" width="140" height="10" rx="5" fill={VIOLET} />
        <rect x="130" y="146" width="206" height="7" rx="3.5" fill={LIGHT} />
        <rect x="130" y="161" width="170" height="7" rx="3.5" fill={LIGHT} />
      </g>
      <rect x="112" y="198" width="250" height="76" rx="12" fill={PALE} />
      <rect x="130" y="216" width="112" height="10" rx="5" fill={BRAND} />
      <rect x="130" y="236" width="190" height="7" rx="3.5" fill={LIGHT} />
      <rect x="130" y="251" width="150" height="7" rx="3.5" fill={LIGHT} />

      <Map x={378} y={108} width={150} height={166} />
      <Pin x={453} y={196} />
    </>
  );
}

/** Pereira y Dosquebradas: dos puntos vecinos en el mismo mapa. */
function TwoCities() {
  return (
    <>
      <rect x="104" y="46" width="432" height="232" rx="16" fill="#fff" />
      <path d="M104 206c80-34 120 22 206-8s120-86 226-60" fill="none" stroke={LIGHT} strokeWidth="16" />
      <path d="M200 46c10 76-30 140 6 232M396 46c-28 80 26 130-8 232M104 108c120 26 260-20 432 14" fill="none" stroke={PALE} strokeWidth="10" />
      <path d="M262 204c36-54 84-66 128-72" fill="none" stroke={VIOLET} strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
      <Pin x={256} y={208} />
      <Pin x={394} y={134} />
    </>
  );
}

function Map({ x, y, width, height }) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} rx="12" fill="#fff" />
      <path
        d={`M${x} ${y + 48}l${width} 30M${x + 44} ${y}l24 ${height}M${x} ${y + 124}l${width}-22`}
        stroke={PALE}
        strokeWidth="9"
      />
    </>
  );
}

function Pin({ x, y }) {
  return (
    <>
      <path d={`M${x} ${y}c-26-30-34-42-34-56a34 34 0 0 1 68 0c0 14-8 26-34 56z`} fill={VIOLET} />
      <circle cx={x} cy={y - 56} r="12" fill="#fff" />
    </>
  );
}
