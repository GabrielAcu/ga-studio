/**
 * Ilustración SVG cinematográfica (estilo comercial navideño) de Papá Noel
 * en su trineo cargado de regalos, tirado por 6 renos al galope con riendas doradas
 * y estela de polvo mágico.
 */
function Reindeer({ x, y, scale = 1, isRudolph = false }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Cuerpo elegante al galope */}
      <path
        d="M -18 4 C -10 -4, 6 -4, 16 1 C 21 3, 25 -4, 28 -10 C 31 -14, 35 -14, 38 -11 C 40 -9, 38 -6, 34 -5 C 30 -4, 26 2, 22 7 C 16 12, 6 12, -4 11 C -12 11, -19 9, -22 5 Z"
        fill="url(#sleigh-gold-body)"
      />
      {/* Patas delanteras extendidas */}
      <path
        d="M 14 7 L 26 17 L 31 15 M 11 8 L 19 20 L 24 20"
        stroke="url(#sleigh-gold-body)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Patas traseras impulsando */}
      <path
        d="M -12 8 L -25 18 L -30 16 M -8 9 L -18 21 L -23 22"
        stroke="url(#sleigh-gold-body)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Astas */}
      <path
        d="M 30 -12 L 26 -24 M 28 -18 L 22 -21 M 32 -13 L 34 -24 M 33 -19 L 38 -22"
        stroke="#ffe9a3"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      {/* Collarín rojo */}
      <path d="M 22 -2 L 28 3" stroke="#e11d38" strokeWidth="2.8" strokeLinecap="round" />
      {/* Nariz roja brillante para Rodolfo (el líder) */}
      {isRudolph && (
        <>
          <circle cx="40" cy="-10" r="7" fill="url(#rudolph-glow)" />
          <circle cx="40" cy="-10" r="2.6" fill="#ff2a4b" />
        </>
      )}
    </g>
  );
}

export default function SantaSleighSvg({ className = '' }) {
  // 6 renos en formación en pares (3 pares tirando del trineo)
  const reindeers = [
    { x: 255, y: 74, scale: 0.78 },
    { x: 278, y: 92, scale: 0.84 },
    { x: 350, y: 64, scale: 0.8 },
    { x: 374, y: 83, scale: 0.86 },
    { x: 446, y: 54, scale: 0.82 },
    { x: 472, y: 74, scale: 0.9, isRudolph: true },
  ];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 560 140"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sleigh-gold-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="50%" stopColor="#f5c451" />
          <stop offset="100%" stopColor="#b97714" />
        </linearGradient>
        <linearGradient id="sleigh-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff4d63" />
          <stop offset="55%" stopColor="#cf122c" />
          <stop offset="100%" stopColor="#6f0614" />
        </linearGradient>
        <radialGradient id="rudolph-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0%" stopColor="#ff3b5c" stopOpacity="1" />
          <stop offset="45%" stopColor="#ff3b5c" stopOpacity=".45" />
          <stop offset="100%" stopColor="#ff3b5c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stardust" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffd97d" stopOpacity="0" />
          <stop offset="60%" stopColor="#ffd97d" stopOpacity=".45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity=".85" />
        </linearGradient>
        <filter id="sleigh-shadow" x="-10%" y="-20%" width="120%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#fbbf24" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Estela de polvo mágico detrás del trineo */}
      <path
        d="M 8 104 Q 65 98 115 92 M 18 116 Q 75 110 128 102"
        stroke="url(#stardust)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {[
        [28, 96, 2.2],
        [48, 108, 1.8],
        [66, 92, 2.5],
        [82, 114, 1.6],
        [98, 96, 2.4],
        [114, 88, 2.0],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#fff3c4" opacity={0.45 + i * 0.08} />
      ))}

      <g filter="url(#sleigh-shadow)">
        {/* Riendas doradas conectando el trineo con los 6 renos */}
        <path
          d="M 190 80 Q 320 84 495 72 M 190 78 Q 315 68 468 54"
          stroke="#ffd97d"
          strokeWidth="1.4"
          strokeOpacity="0.85"
          fill="none"
        />

        {/* Bolsa de regalos atrás del trineo */}
        <path
          d="M 102 68 C 96 48, 114 38, 130 44 C 142 48, 146 66, 138 78 L 106 78 Z"
          fill="#8c5828"
          stroke="#5c3614"
          strokeWidth="1.5"
        />
        {/* Cajas de regalo asomando */}
        <rect x="108" y="42" width="13" height="13" rx="2" fill="#22c55e" stroke="#ffd97d" strokeWidth="1.2" transform="rotate(-12 114 48)" />
        <rect x="122" y="38" width="12" height="12" rx="2" fill="#3b82f6" stroke="#ffd97d" strokeWidth="1.2" transform="rotate(10 128 44)" />

        {/* Papá Noel sentado conduciendo */}
        <g transform="translate(148, 44)">
          {/* Abrigo rojo */}
          <path d="M -8 18 C -8 6, 14 4, 18 18 L 16 32 L -10 32 Z" fill="url(#sleigh-red)" />
          {/* Cabeza y barba blanca */}
          <circle cx="6" cy="4" r="7.5" fill="#fde0c5" />
          <path d="M 0 6 C 2 14, 12 14, 14 6 Z" fill="#ffffff" />
          {/* Gorro de Papá Noel */}
          <path d="M -2 2 C 2 -10, 14 -10, 16 -2 L 2 -2 Z" fill="#e11d38" />
          <rect x="-2" y="0" width="17" height="3.2" rx="1.6" fill="#ffffff" />
          <circle cx="-4" cy="-3" r="2.6" fill="#ffffff" />
          {/* Brazo sosteniendo las riendas */}
          <path d="M 14 16 L 34 22" stroke="#e11d38" strokeWidth="4.2" strokeLinecap="round" />
        </g>

        {/* Cuerpo del trineo */}
        <path
          d="M 94 74 C 98 92, 116 98, 152 98 L 188 96 C 204 94, 212 82, 206 70 C 202 64, 194 68, 190 76 C 182 82, 168 80, 164 70 L 142 74 C 122 76, 108 66, 94 74 Z"
          fill="url(#sleigh-red)"
          stroke="#ffd97d"
          strokeWidth="2.2"
        />
        {/* Patines dorados del trineo */}
        <path
          d="M 86 106 L 198 106 C 214 106, 224 98, 222 88 C 221 83, 214 84, 214 89"
          stroke="url(#sleigh-gold-body)"
          strokeWidth="3.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 116 98 L 116 106 M 176 97 L 176 106"
          stroke="#ffd97d"
          strokeWidth="2.6"
        />

        {/* Los 6 renos tirando del trineo */}
        {reindeers.map((r, idx) => (
          <Reindeer key={idx} {...r} />
        ))}
      </g>
    </svg>
  );
}
