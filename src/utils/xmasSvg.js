/**
 * Generador de decoración navideña en SVG inspirada en diseño_borde_navidad1, diseño_navidad1 y diseño_navidad2:
 * - Guirnalda superior de pino tupido con cinta roja ondeante, moños grandes, estrellas doradas,
 *   pelotitas rayadas/brillantes y destellos cálidos tipo starburst.
 * - Ramas laterales de pino con cinta roja y luces cálidas (borde de pantalla en PC).
 * - Banco de nieve suave para el borde inferior.
 * - Arbolito de Navidad de 5 capas con perlas, moños, luces y estrella.
 * - Cajas de regalo interactivas con tapa animada.
 */

let uid = 0;
const f = (n) => (Math.round(n * 10) / 10).toString();

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BALL = {
  red: ['#ffa3a3', '#d3132b', '#5c0410'],
  gold: ['#fff5c4', '#e5ab28', '#784c04'],
  green: ['#a3ecbb', '#138a4f', '#04341c'],
  blue: ['#93c5fd', '#1d4ed8', '#0a1c4d'],
  silver: ['#ffffff', '#c3ccd4', '#56636d'],
  wine: ['#f5aac8', '#8c1446', '#3a0519'],
};

const LIGHTS = ['#fff2a6', '#ffd23f', '#ff5b5b', '#fff8d6', '#3ef08a', '#ffa63d'];

function defs(p) {
  let s = '<defs>';
  for (const [k, [l, b, d]] of Object.entries(BALL)) {
    s += `<radialGradient id="${p}-b-${k}" cx=".5" cy=".5" r=".56" fx=".33" fy=".28"><stop offset="0" stop-color="${l}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></radialGradient>`;
    s += `<linearGradient id="${p}-f-${k}" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".3" stop-color="${l}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
  }
  LIGHTS.forEach((c, i) => {
    s += `<radialGradient id="${p}-g${i}"><stop offset="0" stop-color="#ffffff" stop-opacity="1"/><stop offset=".28" stop-color="${c}" stop-opacity=".85"/><stop offset=".6" stop-color="${c}" stop-opacity=".28"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  });
  s += `<linearGradient id="${p}-cap" x1="0" x2="1"><stop offset="0" stop-color="#6f5212"/><stop offset=".3" stop-color="#f8e39a"/><stop offset=".55" stop-color="#b98a2c"/><stop offset=".8" stop-color="#f1d47a"/><stop offset="1" stop-color="#6f5212"/></linearGradient>`;
  s += `<radialGradient id="${p}-shade" cx=".42" cy=".38" r=".62"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>`;
  s += `<linearGradient id="${p}-bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5466"/><stop offset=".5" stop-color="#c8102e"/><stop offset="1" stop-color="#6e0412"/></linearGradient>`;
  s += `<linearGradient id="${p}-ribbon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c0716"/><stop offset=".35" stop-color="#e11d38"/><stop offset=".55" stop-color="#ff6b7a"/><stop offset=".8" stop-color="#b91026"/><stop offset="1" stop-color="#680411"/></linearGradient>`;
  s += `<radialGradient id="${p}-star" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#f3c950"/><stop offset="1" stop-color="#8d600c"/></radialGradient>`;
  s += `<radialGradient id="${p}-starglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c4" stop-opacity="1"/><stop offset=".4" stop-color="#facc15" stop-opacity=".45"/><stop offset="1" stop-color="#facc15" stop-opacity="0"/></radialGradient>`;
  return s + '</defs>';
}

/** Destello cálido tipo estrella de luz (como en diseño_navidad1 y diseño_borde_navidad1) */
function warmStarburst(p, x, y, r = 18, delay = 0) {
  const rays = `M${f(x)},${f(y - r)} L${f(x + r * 0.14)},${f(y - r * 0.14)} L${f(x + r)},${f(y)} L${f(x + r * 0.14)},${f(y + r * 0.14)} L${f(x)},${f(y + r)} L${f(x - r * 0.14)},${f(y + r * 0.14)} L${f(x - r)},${f(y)} L${f(x - r * 0.14)},${f(y - r * 0.14)} Z`;
  return (
    `<g class="xl" style="animation-delay:${f(delay)}s;animation-duration:2.2s">` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 1.15)}" fill="url(#${p}-starglow)"/>` +
    `<path d="${rays}" fill="#fffbe6" opacity=".95"/>` +
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.22)}" fill="#ffffff"/>` +
    `</g>`
  );
}

function ballDeco(p, deco, r, cy, rnd) {
  let s = '';
  if (deco === 'stripes') {
    // Pelotitas rayadas como en diseño_borde_navidad1.png
    [-0.52, -0.16, 0.22, 0.56].forEach((offset, idx) => {
      const y = cy + r * offset;
      const h = r * 0.18;
      const fill = idx % 2 === 0 ? '#fff5d6' : 'url(#' + p + '-cap)';
      s += `<path d="M${f(-r * 1.05)},${f(y)} Q0,${f(y + r * 0.18)} ${f(r * 1.05)},${f(y)} L${f(r * 1.05)},${f(y + h)} Q0,${f(y + h + r * 0.18)} ${f(-r * 1.05)},${f(y + h)} Z" fill="${fill}" opacity=".88"/>`;
    });
  } else if (deco === 'band') {
    const w = r * 0.19;
    const k = r * 0.34;
    s += `<path d="M${f(-r)},${f(cy - w)} Q0,${f(cy - w + k)} ${f(r)},${f(cy - w)} L${f(r)},${f(cy + w)} Q0,${f(cy + w + k)} ${f(-r)},${f(cy + w)}Z" fill="url(#${p}-cap)"/>`;
    for (let i = -3; i <= 3; i++) {
      const x = i * r * 0.27;
      const y = cy + (k / 2) * (1 - (x / r) ** 2);
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.055)}" fill="#fff" opacity=".9"/>`;
    }
  } else if (deco === 'glitter') {
    const n = Math.round(r * 1.6);
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * r * 0.92;
      s += `<circle cx="${f(Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d)}" r="${f(r * (0.025 + rnd() * 0.045))}" fill="${rnd() < 0.5 ? '#fff' : '#ffe7a1'}" opacity="${f(0.45 + rnd() * 0.55)}"/>`;
    }
  } else if (deco === 'snow') {
    const L = r * 0.56;
    const b = r * 0.17;
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      d += `M0,${f(cy)}l${f(ca * L)},${f(sa * L)}`;
      const bx = ca * L * 0.6;
      const by = cy + sa * L * 0.6;
      [-0.7, 0.7].forEach((o) => {
        d += `M${f(bx)},${f(by)}l${f(Math.cos(a + o) * b)},${f(Math.sin(a + o) * b)}`;
      });
    }
    s += `<path d="${d}" stroke="#fff" stroke-width="${f(r * 0.06)}" stroke-linecap="round" fill="none" opacity=".92"/>`;
    s += `<circle cx="0" cy="${f(cy)}" r="${f(r * 0.07)}" fill="#fff"/>`;
  } else if (deco === 'zigzag') {
    [
      [-0.05, `url(#${p}-cap)`, 0.11],
      [0.2, '#fff', 0.05],
      [-0.3, '#fff', 0.05],
    ].forEach(([oy, col, sw]) => {
      let d = '';
      for (let i = 0; i <= 8; i++) {
        const x = -r + (i * r) / 4;
        const y = cy + oy * r + (i % 2 ? r * 0.12 : -r * 0.12) + 0.12 * r * (1 - (x / r) ** 2);
        d += (i ? 'L' : 'M') + f(x) + ',' + f(y);
      }
      s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${f(r * sw)}" stroke-linejoin="round" opacity=".9"/>`;
    });
  }
  return s;
}

function ornament(p, o, rnd) {
  const { r, color = 'red', deco = 'stripes', len = 20, type = 'ball', thread = '#f3d27a', tw = 1 } = o;
  const ringR = Math.max(1.6, r * 0.09);
  const capW = r * 0.5;
  const capH = Math.max(3, r * 0.26);
  const capY = len + ringR * 1.6;
  let s = `<line x1="0" y1="0" x2="0" y2="${f(len)}" stroke="${thread}" stroke-width="${tw}"/>`;
  s += `<circle cx="0" cy="${f(len)}" r="${f(ringR)}" fill="none" stroke="#e5b84b" stroke-width="${f(Math.max(1, ringR * 0.55))}"/>`;
  let h;

  const cap = `<rect x="${f(-capW / 2)}" y="${f(capY)}" width="${f(capW)}" height="${f(capH)}" rx="${f(capH * 0.25)}" fill="url(#${p}-cap)"/>`;

  if (type === 'star') {
    const R = r;
    const cy = capY + R * 0.95;
    const pts = [];
    const hpts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? R * 0.44 : R;
      pts.push(`${f(Math.cos(a) * rr)},${f(cy + Math.sin(a) * rr)}`);
      hpts.push(`${f(Math.cos(a) * rr * 0.55 - R * 0.06)},${f(cy - R * 0.06 + Math.sin(a) * rr * 0.55)}`);
    }
    s += `<polygon points="${pts.join(' ')}" fill="url(#${p}-star)" stroke="#a87532" stroke-width="${f(R * 0.04)}" stroke-linejoin="round"/>`;
    s += `<polygon points="${hpts.join(' ')}" fill="#fff" opacity=".32"/>`;
    h = cy + R + 4;
  } else {
    const cy = capY + capH + r * 0.94;
    const id = `${p}-c${++uid}`;
    s += `<clipPath id="${id}"><circle cx="0" cy="${f(cy)}" r="${f(r)}"/></clipPath>`;
    s += `<circle cx="0" cy="${f(cy)}" r="${f(r)}" fill="url(#${p}-b-${color})"/>`;
    s += `<g clip-path="url(#${id})">${ballDeco(p, deco, r, cy, rnd)}<circle cx="0" cy="${f(cy)}" r="${f(r)}" fill="url(#${p}-shade)"/></g>`;
    s += `<ellipse cx="${f(-r * 0.36)}" cy="${f(cy - r * 0.4)}" rx="${f(r * 0.24)}" ry="${f(r * 0.13)}" transform="rotate(-38 ${f(-r * 0.36)} ${f(cy - r * 0.4)})" fill="#fff" opacity=".82"/>`;
    s += cap;
    h = cy + r + 4;
  }
  return { svg: s, h };
}

function bow(p, x, y, s) {
  return (
    `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">` +
    `<path d="M-2,2 L-14,26 L-8,22 L-5,28 L3,3Z M2,2 L14,26 L8,22 L5,28 L-3,3Z" fill="url(#${p}-bow)"/>` +
    `<path d="M0,0 C-8,-14 -26,-16 -26,-4 C-26,9 -8,6 0,0Z M0,0 C8,-14 26,-16 26,-4 C26,9 8,6 0,0Z" fill="url(#${p}-bow)" stroke="#ff8a96" stroke-width=".8" stroke-opacity=".75"/>` +
    `<ellipse cx="0" cy="0" rx="5" ry="5.5" fill="#b30f24" stroke="#ff8a96" stroke-width=".7"/></g>`
  );
}

/** Guirnalda superior tupida con cinta roja ondeante, destellos cálidos, estrellas y pelotitas rayadas */
export function buildPineGarlandSVG(width = 1440) {
  const swag = width < 700 ? 185 : 250;
  const sag = width < 700 ? 24 : 32;
  const top = 8;
  const s = width < 700 ? 0.8 : 0.96;
  const p = `xmgar_${++uid}`;
  const rnd = mulberry32(23);
  const n = Math.max(3, Math.round(width / swag));
  const sw = width / n;
  const H = Math.ceil(top + sag + 88 * s);
  const COLORS = ['red', 'gold', 'blue', 'green', 'red', 'gold'];
  const DECOS = ['stripes', 'snow', 'stripes', 'glitter', 'band', 'stripes'];

  let base = '';
  let ribbonPath = '';
  let dark = '';
  let mid = '';
  let light = '';
  let frost = '';
  let berries = '';
  let sparkles = '';
  let bowsS = '';
  let ballsS = '';

  for (let i = 0; i < n; i++) {
    const x0 = i * sw;
    const x1 = x0 + sw;
    const cx = (x0 + x1) / 2;
    const cy = top + 2 * sag;
    base += `M${f(x0)},${top} Q${f(cx)},${f(cy)} ${f(x1)},${top} `;
    // Cinta roja ondeante (estilo diseño_navidad1)
    ribbonPath += `M${f(x0)},${f(top + 4)} Q${f(cx)},${f(cy + 14 * s)} ${f(x1)},${f(top + 4)} `;

    const pt = (t) => [
      (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1,
      (1 - t) ** 2 * top + 2 * (1 - t) * t * cy + t * t * top,
    ];
    const tan = (t) =>
      Math.atan2(
        2 * (1 - t) * (cy - top) + 2 * t * (top - cy),
        2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx)
      );

    const steps = Math.ceil(sw / (2.7 * s));
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      const [x, y] = pt(t);
      const a = tan(t);
      for (let k = 0; k < 5; k++) {
        const side = rnd() < 0.5 ? -1 : 1;
        const ang = a + side * (Math.PI / 2) * (0.25 + rnd() * 0.85) - 0.35;
        const len = (8 + rnd() * 11) * s;
        const off = (rnd() - 0.5) * 7 * s;
        const sx = x - Math.sin(a) * off;
        const sy = y + Math.cos(a) * off;
        const seg = `M${f(sx)},${f(sy)}l${f(Math.cos(ang) * len)},${f(Math.sin(ang) * len)}`;
        const r = rnd();
        if (r < 0.38) dark += seg;
        else if (r < 0.78) mid += seg;
        else if (r < 0.94) light += seg;
        else frost += seg;
      }
    }

    // Bayas rojas
    for (let b = 0; b < 3; b++) {
      const [x, y] = pt(0.16 + rnd() * 0.68);
      for (let q = 0; q < 2; q++) {
        const bx = x + (rnd() - 0.5) * 7 * s;
        const by = y + (rnd() - 0.5) * 7 * s;
        const br = (2.3 + rnd()) * s;
        berries += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(br)}" fill="#d1112c"/><circle cx="${f(bx - br * 0.35)}" cy="${f(by - br * 0.35)}" r="${f(br * 0.32)}" fill="#fff" opacity=".75"/>`;
      }
    }

    // Destellos cálidos starburst en cada festón (estilo diseño_navidad1)
    [0.25, 0.5, 0.75].forEach((lt, idx) => {
      const [lx, ly] = pt(lt);
      sparkles += warmStarburst(p, lx, ly + 2, (idx === 1 ? 18 : 13) * s, -rnd() * 3);
    });

    // Pelotita rayada o estrella dorada colgando (estilo diseño_borde_navidad1)
    const [bx, by] = pt(0.5);
    const isStar = i % 3 === 1;
    const orn = ornament(
      p,
      isStar
        ? { r: 14 * s, len: 22 * s, type: 'star', tw: 1 }
        : {
            r: 14 * s,
            len: (i % 2 ? 22 : 12) * s,
            color: COLORS[i % COLORS.length],
            deco: DECOS[i % DECOS.length],
            tw: 1,
          },
      rnd
    );
    ballsS += `<g class="xs" style="transform-origin:${f(bx)}px ${f(by)}px;animation-delay:${f(-rnd() * 4)}s;animation-duration:${f(2.8 + rnd() * 1.6)}s"><g transform="translate(${f(bx)},${f(by)})">${orn.svg}</g></g>`;
  }

  // Moños rojos grandes en las esquinas y uniones
  for (let i = 0; i <= n; i++) {
    const isCorner = i === 0 || i === n;
    bowsS += bow(p, i * sw, top + (isCorner ? 10 : 3) * s, (isCorner ? 1.15 : 0.8) * s);
  }

  const lw = (w) => f(w * s);
  const body =
    ballsS +
    `<path d="${base}" fill="none" stroke="#12361f" stroke-width="${lw(13)}" stroke-linecap="round"/>` +
    `<path d="${dark}" stroke="#194d2b" stroke-width="${lw(2.2)}" stroke-linecap="round" fill="none"/>` +
    `<path d="${mid}" stroke="#297540" stroke-width="${lw(1.9)}" stroke-linecap="round" fill="none"/>` +
    `<path d="${light}" stroke="#4fa861" stroke-width="${lw(1.6)}" stroke-linecap="round" fill="none"/>` +
    `<path d="${frost}" stroke="#eef8f1" stroke-width="${lw(1.5)}" stroke-linecap="round" fill="none" opacity=".88"/>` +
    `<path d="${ribbonPath}" fill="none" stroke="url(#${p}-ribbon)" stroke-width="${lw(5.5)}" stroke-linecap="round" opacity=".92"/>` +
    berries +
    bowsS +
    sparkles;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(width)} ${H}" class="w-full h-auto block overflow-visible" aria-hidden="true">${defs(p)}${body}</svg>`;
}

/** Ramas laterales de pino + cinta roja + destellos cálidos (borde estilo diseño_navidad1) */
export function buildSidePineBranchSVG(side = 'left') {
  const p = `xmside_${side}_${++uid}`;
  const rnd = mulberry32(side === 'left' ? 51 : 83);
  const W = 72;
  const H = 640;
  const edgeX = side === 'left' ? 10 : W - 10;
  const inward = side === 'left' ? 1 : -1;

  let dark = '';
  let mid = '';
  let light = '';
  let sparkles = '';

  for (let y = 18; y < H - 18; y += 7) {
    for (let k = 0; k < 4; k++) {
      const ang = (inward === 1 ? 0 : Math.PI) + (rnd() - 0.5) * 1.4;
      const len = 14 + rnd() * 20;
      const sy = y + (rnd() - 0.5) * 6;
      const seg = `M${f(edgeX)},${f(sy)}l${f(Math.cos(ang) * len)},${f(Math.sin(ang) * len)}`;
      const r = rnd();
      if (r < 0.4) dark += seg;
      else if (r < 0.8) mid += seg;
      else light += seg;
    }
  }

  [110, 260, 410, 540].forEach((y, idx) => {
    sparkles += warmStarburst(p, edgeX + inward * 14, y, idx % 2 === 0 ? 18 : 14, -idx * 0.6);
  });

  const rib = `M${edgeX},0 Q${edgeX + inward * 30},110 ${edgeX + inward * 6},220 Q${edgeX + inward * 28},340 ${edgeX + inward * 8},460 Q${edgeX + inward * 24},550 ${edgeX},640`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="h-full w-full block overflow-visible" preserveAspectRatio="none" aria-hidden="true">` +
    defs(p) +
    `<path d="${dark}" stroke="#164626" stroke-width="2.4" stroke-linecap="round" fill="none"/>` +
    `<path d="${mid}" stroke="#297540" stroke-width="2" stroke-linecap="round" fill="none"/>` +
    `<path d="${light}" stroke="#52ad64" stroke-width="1.6" stroke-linecap="round" fill="none"/>` +
    `<path d="${rib}" fill="none" stroke="url(#${p}-ribbon)" stroke-width="6" stroke-linecap="round" opacity=".9"/>` +
    sparkles +
    `</svg>`
  );
}

/** Banco de nieve suave para el borde inferior (estilo diseño_navidad1) */
export function buildSnowBankSVG() {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 72" preserveAspectRatio="none" class="w-full h-10 sm:h-14 block" aria-hidden="true">` +
    `<defs><linearGradient id="snowbank-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity=".92"/><stop offset="100%" stop-color="#dbeafe" stop-opacity=".98"/></linearGradient></defs>` +
    `<path d="M0,42 Q180,10 360,34 T720,28 T1080,36 T1440,22 L1440,72 L0,72 Z" fill="url(#snowbank-grad)" opacity=".45"/>` +
    `<path d="M0,52 Q240,22 480,44 T960,38 T1440,46 L1440,72 L0,72 Z" fill="url(#snowbank-grad)" opacity=".85"/>` +
    `</svg>`
  );
}

export function buildHangingOrnaments() {
  const items = [
    { left: 5, len: 55, r: 22, color: 'red', deco: 'stripes' },
    { left: 12, len: 125, r: 24, color: 'gold', deco: 'snow' },
    { left: 86, len: 60, r: 21, type: 'star' },
    { left: 92, len: 135, r: 25, color: 'blue', deco: 'snow' },
    { left: 97, len: 80, r: 21, color: 'green', deco: 'stripes' },
  ];

  return items.map((o, idx) => {
    const p = `xmhang_${idx}_${++uid}`;
    const rnd = mulberry32(41 + idx * 17);
    const orn = ornament(p, { ...o, thread: '#f3d27a', tw: 1.3 }, rnd);
    const w = Math.ceil(o.r * 2 + 12);
    const h = Math.ceil(orn.h);
    return {
      key: p,
      left: `${o.left}%`,
      marginLeft: `${-w / 2}px`,
      duration: `${f(2.9 + rnd() * 1.8)}s`,
      delay: `${f(-rnd() * 3.5)}s`,
      amp: `${f(2.2 + rnd() * 2.2)}deg`,
      svg: `<svg width="${w}" height="${h}" viewBox="${f(-w / 2)} 0 ${w} ${h}" aria-hidden="true">${defs(p)}${orn.svg}</svg>`,
    };
  });
}

export function buildChristmasTreeSVG() {
  const p = `xtree_${++uid}`;
  const rnd = mulberry32(77);
  const W = 400;
  const H = 470;
  const cx = 200;

  const tiers = [
    { topY: 64, botY: 146, topW: 12, botW: 84 },
    { topY: 118, botY: 212, topW: 36, botW: 124 },
    { topY: 176, botY: 282, topW: 54, botW: 162 },
    { topY: 240, botY: 352, topW: 72, botW: 198 },
    { topY: 304, botY: 410, topW: 92, botW: 230 },
  ];

  let layersSvg = '';
  let darkNeedles = '';
  let midNeedles = '';
  let lightNeedles = '';
  let snowTips = '';

  tiers.forEach((tier, idx) => {
    const { topY, botY, topW, botW } = tier;
    const h = botY - topY;
    const scallops = 7 + idx * 2;
    let d = `M ${f(cx - topW / 2)},${f(topY)} `;
    d += `Q ${f(cx - topW * 0.65)},${f(topY + h * 0.55)} ${f(cx - botW / 2)},${f(botY - 8)} `;
    const stepW = botW / scallops;
    for (let s = 0; s < scallops; s++) {
      const sx0 = cx - botW / 2 + s * stepW;
      const sx1 = sx0 + stepW;
      const smid = (sx0 + sx1) / 2;
      const dip = botY + 12 + (s % 2 === 0 ? 5 : 0);
      d += `Q ${f(smid)},${f(dip)} ${f(sx1)},${f(botY - 8)} `;
    }
    d += `Q ${f(cx + topW * 0.65)},${f(topY + h * 0.55)} ${f(cx + topW / 2)},${f(topY)} Z`;
    layersSvg += `<path d="${d}" fill="url(#${p}-tier-${idx % 2})" stroke="#0d2c19" stroke-width="1.5" filter="url(#${p}-drop)"/>`;

    const needleCount = 55 + idx * 18;
    for (let n = 0; n < needleCount; n++) {
      const t = Math.pow(rnd(), 0.85);
      const y = topY + 8 + t * (h - 12);
      const halfW = topW / 2 + t * ((botW - topW) / 2) * 0.92;
      const x = cx + (rnd() * 2 - 1) * halfW;
      const dir = x < cx ? -1 : 1;
      const ang = Math.PI / 2 + dir * (0.25 + rnd() * 0.65);
      const len = 9 + rnd() * 10;
      const seg = `M${f(x)},${f(y)}l${f(Math.cos(ang) * len)},${f(Math.sin(ang) * len)}`;
      const pick = rnd();
      if (pick < 0.36) darkNeedles += seg;
      else if (pick < 0.78) midNeedles += seg;
      else if (pick < 0.94) lightNeedles += seg;
      else snowTips += seg;
    }
  });

  const swagRows = [
    { y0: 132, y1: 145, w0: 56, w1: 72 },
    { y0: 192, y1: 210, w0: 88, w1: 112 },
    { y0: 258, y1: 280, w0: 122, w1: 148 },
    { y0: 326, y1: 352, w0: 156, w1: 186 },
    { y0: 382, y1: 398, w0: 190, w1: 204 },
  ];

  let tinselSvg = '';
  let pearlsSvg = '';
  let treeLightsSvg = '';
  swagRows.forEach((row, rIdx) => {
    const xL = cx - row.w0 / 2;
    const xR = cx + row.w1 / 2;
    const cY = (row.y0 + row.y1) / 2 + 24;
    tinselSvg += `<path d="M${f(xL)},${f(row.y0)} Q${f(cx)},${f(cY)} ${f(xR)},${f(row.y1)}" fill="none" stroke="url(#${p}-cap)" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>`;

    const count = 6 + rIdx * 2;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const px = (1 - t) ** 2 * xL + 2 * (1 - t) * t * cx + t * t * xR;
      const py = (1 - t) ** 2 * row.y0 + 2 * (1 - t) * t * cY + t * t * row.y1;
      pearlsSvg += `<circle cx="${f(px)}" cy="${f(py)}" r="2.6" fill="#fff6cf" stroke="#a87532" stroke-width=".6"/>`;

      if (i < count && i % 2 === 0) {
        const lt = (i + 0.5) / count;
        const lx = (1 - lt) ** 2 * xL + 2 * (1 - lt) * lt * cx + lt * lt * xR;
        const ly = (1 - lt) ** 2 * row.y0 + 2 * (1 - lt) * lt * cY + lt * lt * row.y1 - 4;
        treeLightsSvg += warmStarburst(p, lx, ly, 14, -rnd() * 3);
      }
    }
  });

  const treeOrnaments = [
    { x: 182, y: 112, r: 10, color: 'red', deco: 'stripes' },
    { x: 222, y: 128, r: 9.5, color: 'gold', deco: 'glitter' },
    { x: 158, y: 168, r: 12, color: 'gold', deco: 'snow' },
    { x: 204, y: 176, r: 11, color: 'red', deco: 'stripes' },
    { x: 244, y: 184, r: 11.5, color: 'blue', deco: 'snow' },
    { x: 138, y: 232, r: 13, color: 'red', deco: 'band' },
    { x: 182, y: 244, r: 12.5, color: 'gold', deco: 'stripes' },
    { x: 226, y: 238, r: 13.5, color: 'red', deco: 'glitter' },
    { x: 266, y: 252, r: 11.5, color: 'gold', deco: 'band' },
    { x: 118, y: 306, r: 14, color: 'red', deco: 'snow' },
    { x: 162, y: 318, r: 13, color: 'gold', deco: 'stripes' },
    { x: 206, y: 308, r: 14.5, color: 'blue', deco: 'snow' },
    { x: 248, y: 322, r: 13, color: 'red', deco: 'glitter' },
    { x: 286, y: 310, r: 12.5, color: 'gold', deco: 'zigzag' },
    { x: 104, y: 376, r: 14.5, color: 'gold', deco: 'band' },
    { x: 148, y: 388, r: 15, color: 'red', deco: 'stripes' },
    { x: 198, y: 382, r: 14, color: 'gold', deco: 'snow' },
    { x: 244, y: 392, r: 15, color: 'red', deco: 'glitter' },
    { x: 294, y: 380, r: 14, color: 'gold', deco: 'band' },
  ];

  let ballsSvg = '';
  treeOrnaments.forEach((b) => {
    const orn = ornament(p, { r: b.r, len: 5, color: b.color, deco: b.deco, tw: 1 }, rnd);
    const topY = b.y - b.r - 8;
    ballsSvg +=
      `<g class="xs" style="transform-origin:${f(b.x)}px ${f(topY)}px;animation-delay:${f(-rnd() * 4)}s;animation-duration:${f(2.6 + rnd() * 1.6)}s">` +
      `<g transform="translate(${f(b.x)},${f(topY)})">${orn.svg}</g></g>`;
  });

  const treeBows = [
    [172, 146, 0.72],
    [230, 152, 0.72],
    [148, 206, 0.8],
    [252, 214, 0.8],
    [128, 276, 0.86],
    [202, 272, 0.85],
    [274, 282, 0.86],
    [122, 350, 0.92],
    [278, 354, 0.92],
  ];
  let bowsSvg = '';
  treeBows.forEach(([bx, by, bs]) => {
    bowsSvg += bow(p, bx, by, bs);
  });

  const starY = 48;
  const starR = 30;
  const sPts = [];
  const sInPts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? starR * 0.42 : starR;
    sPts.push(`${f(cx + Math.cos(a) * rr)},${f(starY + Math.sin(a) * rr)}`);
    sInPts.push(`${f(cx + Math.cos(a) * rr * 0.55)},${f(starY + Math.sin(a) * rr * 0.55)}`);
  }

  const starSvg =
    `<g>` +
    `<circle cx="${cx}" cy="${starY}" r="56" fill="url(#${p}-starglow)" class="xl"/>` +
    `<polygon points="${sPts.join(' ')}" fill="url(#${p}-star)" stroke="#b8821e" stroke-width="1.4" stroke-linejoin="round"/>` +
    `<polygon points="${sInPts.join(' ')}" fill="#fffbe6" opacity=".6"/>` +
    `<circle cx="${cx}" cy="${starY}" r="4.5" fill="#ffffff"/>` +
    `</g>`;

  const customDefs = defs(p).replace(
    '</defs>',
    `<linearGradient id="${p}-tier-0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8548"/><stop offset=".55" stop-color="#1c5c30"/><stop offset="1" stop-color="#0f381c"/></linearGradient>` +
      `<linearGradient id="${p}-tier-1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27733e"/><stop offset=".55" stop-color="#174f28"/><stop offset="1" stop-color="#0c2f17"/></linearGradient>` +
      `<linearGradient id="${p}-trunk" x1="0" x2="1"><stop offset="0" stop-color="#3b2210"/><stop offset=".45" stop-color="#6e4121"/><stop offset="1" stop-color="#2d180a"/></linearGradient>` +
      `<radialGradient id="${p}-snowbase" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".98"/><stop offset=".7" stop-color="#e2f1ff" stop-opacity=".82"/><stop offset="1" stop-color="#e2f1ff" stop-opacity="0"/></radialGradient>` +
      `<filter id="${p}-drop" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#000" flood-opacity=".38"/></filter>` +
      `</defs>`
  );

  const trunkAndBase =
    `<ellipse cx="${cx}" cy="442" rx="175" ry="24" fill="url(#${p}-snowbase)"/>` +
    `<rect x="${cx - 22}" y="395" width="44" height="46" rx="6" fill="url(#${p}-trunk)" stroke="#241206" stroke-width="1.5"/>` +
    `<path d="M${cx - 48},432 L${cx + 48},432 L${cx + 38},452 L${cx - 38},452 Z" fill="#991b1b" stroke="#facc15" stroke-width="2"/>`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="w-full h-auto block overflow-visible" aria-hidden="true">` +
    customDefs +
    trunkAndBase +
    layersSvg +
    `<path d="${darkNeedles}" stroke="#11381e" stroke-width="2.2" stroke-linecap="round" fill="none"/>` +
    `<path d="${midNeedles}" stroke="#2d7c45" stroke-width="2" stroke-linecap="round" fill="none"/>` +
    `<path d="${lightNeedles}" stroke="#54b267" stroke-width="1.7" stroke-linecap="round" fill="none"/>` +
    `<path d="${snowTips}" stroke="#eef8f1" stroke-width="1.9" stroke-linecap="round" fill="none" opacity=".92"/>` +
    tinselSvg +
    pearlsSvg +
    bowsSvg +
    ballsSvg +
    treeLightsSvg +
    starSvg +
    `</svg>`
  );
}

export function buildGiftBoxSVG(boxColor, ribbonColor, idx) {
  const p = `xgift${idx}_${++uid}`;
  const [bL, bM, bD] = boxColor;
  const [rL, rM, rD] = ribbonColor;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 135" class="xmas-gift-svg h-24 w-24 block overflow-visible" style="animation-delay:${-idx * 0.9}s" aria-hidden="true">` +
    `<defs>` +
    `<linearGradient id="${p}-box" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bL}"/><stop offset=".5" stop-color="${bM}"/><stop offset="1" stop-color="${bD}"/></linearGradient>` +
    `<linearGradient id="${p}-rib" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${rD}"/><stop offset=".35" stop-color="${rL}"/><stop offset=".65" stop-color="${rM}"/><stop offset="1" stop-color="${rD}"/></linearGradient>` +
    `</defs>` +
    `<ellipse cx="65" cy="126" rx="48" ry="6" fill="rgba(0,0,0,.38)"/>` +
    `<circle cx="65" cy="68" r="46" fill="${rL}" opacity="0" class="xmas-gift-burst transition-opacity duration-300"/>` +
    `<g>` +
    `<rect x="20" y="54" width="90" height="70" rx="6" fill="url(#${p}-box)" stroke="${bD}" stroke-width="1.5"/>` +
    `<rect x="20" y="54" width="90" height="10" fill="#000" opacity=".18"/>` +
    `<rect x="57" y="54" width="16" height="70" fill="url(#${p}-rib)"/>` +
    `<rect x="20" y="82" width="90" height="13" fill="url(#${p}-rib)"/>` +
    `<rect x="25" y="60" width="6" height="58" rx="3" fill="#fff" opacity=".22"/>` +
    `</g>` +
    `<g class="xmas-gift-lid">` +
    `<path d="M65,38 C48,18 26,22 30,36 C33,46 52,44 65,38 Z" fill="url(#${p}-rib)" stroke="${rD}" stroke-width="1"/>` +
    `<path d="M65,38 C82,18 104,22 100,36 C97,46 78,44 65,38 Z" fill="url(#${p}-rib)" stroke="${rD}" stroke-width="1"/>` +
    `<ellipse cx="65" cy="37" rx="7" ry="6" fill="${rM}" stroke="${rL}" stroke-width="1"/>` +
    `<rect x="15" y="38" width="100" height="19" rx="5" fill="url(#${p}-box)" stroke="${bD}" stroke-width="1.5"/>` +
    `<rect x="56" y="38" width="18" height="19" fill="url(#${p}-rib)"/>` +
    `<rect x="20" y="41" width="90" height="4" rx="2" fill="#fff" opacity=".28"/>` +
    `</g>` +
    `</svg>`
  );
}
