/**
 * Generador de gráficos navideños en SVG puro (sin dependencias externas):
 * - Guirnalda de pino con luces titilantes, moños y esferas sombreadas
 * - Adornos colgantes (bolas, estrella, gota) para el Hero
 * - Arbolito de Navidad ilustrado de 5 capas con perlas, moños, luces y estrella
 * - Cajas de regalo interactivas con tapa animada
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
  gold: ['#fff3c4', '#dca32a', '#6e4706'],
  green: ['#a3ecbb', '#138a4f', '#04341c'],
  blue: ['#b4d6f5', '#1f5c99', '#0a2140'],
  silver: ['#ffffff', '#c3ccd4', '#56636d'],
  wine: ['#f5aac8', '#8c1446', '#3a0519'],
};

const LIGHTS = ['#ff4b4b', '#ffd23f', '#3ef08a', '#4cb4ff', '#ff7ad9', '#ffa63d'];

function defs(p) {
  let s = '<defs>';
  for (const [k, [l, b, d]] of Object.entries(BALL)) {
    s += `<radialGradient id="${p}-b-${k}" cx=".5" cy=".5" r=".56" fx=".33" fy=".28"><stop offset="0" stop-color="${l}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></radialGradient>`;
    s += `<linearGradient id="${p}-f-${k}" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".3" stop-color="${l}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></linearGradient>`;
  }
  LIGHTS.forEach((c, i) => {
    s += `<radialGradient id="${p}-g${i}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".35" stop-color="${c}" stop-opacity=".38"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  });
  s += `<linearGradient id="${p}-cap" x1="0" x2="1"><stop offset="0" stop-color="#6f5212"/><stop offset=".3" stop-color="#f8e39a"/><stop offset=".55" stop-color="#b98a2c"/><stop offset=".8" stop-color="#f1d47a"/><stop offset="1" stop-color="#6f5212"/></linearGradient>`;
  s += `<radialGradient id="${p}-shade" cx=".42" cy=".38" r=".62"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient>`;
  s += `<linearGradient id="${p}-bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5466"/><stop offset=".5" stop-color="#d0142c"/><stop offset="1" stop-color="#7d0614"/></linearGradient>`;
  s += `<radialGradient id="${p}-star" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#f3c950"/><stop offset="1" stop-color="#8d600c"/></radialGradient>`;
  s += `<radialGradient id="${p}-starglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe88a" stop-opacity=".9"/><stop offset=".45" stop-color="#f3c950" stop-opacity=".35"/><stop offset="1" stop-color="#f3c950" stop-opacity="0"/></radialGradient>`;
  return s + '</defs>';
}

function ballDeco(p, deco, r, cy, rnd) {
  let s = '';
  if (deco === 'band') {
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
  } else if (deco === 'lines') {
    [0.34, 0.7].forEach((k) => {
      s += `<ellipse cx="0" cy="${f(cy)}" rx="${f(r * k)}" ry="${f(r)}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="${f(r * 0.05)}"/>`;
    });
    s += `<ellipse cx="0" cy="${f(cy)}" rx="${f(r)}" ry="${f(r * 0.3)}" fill="none" stroke="#d8aa63" stroke-opacity=".85" stroke-width="${f(r * 0.07)}"/>`;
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
  const { r, color = 'red', deco = 'plain', len = 20, type = 'ball', thread = '#d9c27a', tw = 1 } = o;
  const ringR = Math.max(1.6, r * 0.09);
  const capW = r * 0.5;
  const capH = Math.max(3, r * 0.26);
  const capY = len + ringR * 1.6;
  let s = `<line x1="0" y1="0" x2="0" y2="${f(len)}" stroke="${thread}" stroke-width="${tw}"/>`;
  s += `<circle cx="0" cy="${f(len)}" r="${f(ringR)}" fill="none" stroke="#c9a04a" stroke-width="${f(Math.max(1, ringR * 0.55))}"/>`;
  let h;

  const cap = `<rect x="${f(-capW / 2)}" y="${f(capY)}" width="${f(capW)}" height="${f(capH)}" rx="${f(capH * 0.25)}" fill="url(#${p}-cap)"/>`;

  if (type === 'star') {
    const R = r;
    const cy = capY + R * 0.95;
    const pts = [];
    const hpts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? R * 0.45 : R;
      pts.push(`${f(Math.cos(a) * rr)},${f(cy + Math.sin(a) * rr)}`);
      hpts.push(`${f(Math.cos(a) * rr * 0.55 - R * 0.06)},${f(cy - R * 0.06 + Math.sin(a) * rr * 0.55)}`);
    }
    s += `<polygon points="${pts.join(' ')}" fill="url(#${p}-star)" stroke="#a87532" stroke-width="${f(R * 0.04)}" stroke-linejoin="round"/>`;
    s += `<polygon points="${hpts.join(' ')}" fill="#fff" opacity=".28"/>`;
    h = cy + R + 4;
  } else if (type === 'finial') {
    const top = capY + capH * 0.8;
    const H = r * 3.2;
    const P = (y) => f(top + y);
    const body = `M0,${P(0)} C${f(r * 0.6)},${P(0)} ${f(r)},${P(H * 0.2)} ${f(r)},${P(H * 0.38)} C${f(r)},${P(H * 0.58)} ${f(r * 0.32)},${P(H * 0.72)} 0,${P(H)} C${f(-r * 0.32)},${P(H * 0.72)} ${f(-r)},${P(H * 0.58)} ${f(-r)},${P(H * 0.38)} C${f(-r)},${P(H * 0.2)} ${f(-r * 0.6)},${P(0)} 0,${P(0)}Z`;
    const id = `${p}-fc${++uid}`;
    s += `<clipPath id="${id}"><path d="${body}"/></clipPath>`;
    s += `<path d="${body}" fill="url(#${p}-f-${color})"/>`;
    s += `<g clip-path="url(#${id})"><ellipse cx="0" cy="${P(H * 0.38)}" rx="${f(r * 1.1)}" ry="${f(r * 0.16)}" fill="none" stroke="#f1d47a" stroke-opacity=".9" stroke-width="${f(r * 0.12)}"/><ellipse cx="${f(-r * 0.45)}" cy="${P(H * 0.3)}" rx="${f(r * 0.13)}" ry="${f(r * 0.6)}" fill="#fff" opacity=".55"/></g>`;
    s += cap;
    h = top + H + 4;
  } else {
    const cy = capY + capH + r * 0.94;
    const id = `${p}-c${++uid}`;
    s += `<clipPath id="${id}"><circle cx="0" cy="${f(cy)}" r="${f(r)}"/></clipPath>`;
    s += `<circle cx="0" cy="${f(cy)}" r="${f(r)}" fill="url(#${p}-b-${color})"/>`;
    s += `<g clip-path="url(#${id})">${ballDeco(p, deco, r, cy, rnd)}<circle cx="0" cy="${f(cy)}" r="${f(r)}" fill="url(#${p}-shade)"/></g>`;
    s += `<ellipse cx="${f(-r * 0.36)}" cy="${f(cy - r * 0.4)}" rx="${f(r * 0.24)}" ry="${f(r * 0.13)}" transform="rotate(-38 ${f(-r * 0.36)} ${f(cy - r * 0.4)})" fill="#fff" opacity=".78"/>`;
    s += cap;
    h = cy + r + 4;
  }
  return { svg: s, h };
}

function bow(p, x, y, s) {
  return (
    `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">` +
    `<path d="M-1,1 L-10,19 L-6,17 L-4,21 L2,2Z M1,1 L10,19 L6,17 L4,21 L-2,2Z" fill="url(#${p}-bow)"/>` +
    `<path d="M0,0 C-6,-11 -21,-13 -21,-3 C-21,7 -6,5 0,0Z M0,0 C6,-11 21,-13 21,-3 C21,7 6,5 0,0Z" fill="url(#${p}-bow)" stroke="#ff7d8a" stroke-width=".7" stroke-opacity=".7"/>` +
    `<ellipse cx="0" cy="0" rx="4" ry="4.6" fill="#b30f24" stroke="#ff7d8a" stroke-width=".6"/></g>`
  );
}

export function buildPineGarlandSVG(width = 1440) {
  const swag = width < 700 ? 180 : 240;
  const sag = width < 700 ? 22 : 28;
  const top = 6;
  const s = width < 700 ? 0.78 : 0.92;
  const p = `xmgar_${++uid}`;
  const rnd = mulberry32(19);
  const n = Math.max(3, Math.round(width / swag));
  const sw = width / n;
  const H = Math.ceil(top + sag + 74 * s);
  const COLORS = ['red', 'gold', 'green', 'silver', 'wine', 'blue'];
  const DECOS = ['band', 'glitter', 'plain', 'snow', 'lines', 'zigzag'];

  let base = '';
  let dark = '';
  let mid = '';
  let light = '';
  let frost = '';
  let berries = '';
  let lights = '';
  let bowsS = '';
  let ballsS = '';

  for (let i = 0; i < n; i++) {
    const x0 = i * sw;
    const x1 = x0 + sw;
    const cx = (x0 + x1) / 2;
    const cy = top + 2 * sag;
    base += `M${f(x0)},${top} Q${f(cx)},${f(cy)} ${f(x1)},${top} `;
    const pt = (t) => [
      (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1,
      (1 - t) ** 2 * top + 2 * (1 - t) * t * cy + t * t * top,
    ];
    const tan = (t) =>
      Math.atan2(
        2 * (1 - t) * (cy - top) + 2 * t * (top - cy),
        2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx)
      );

    const steps = Math.ceil(sw / (3 * s));
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      const [x, y] = pt(t);
      const a = tan(t);
      for (let k = 0; k < 4; k++) {
        const side = rnd() < 0.5 ? -1 : 1;
        const ang = a + side * (Math.PI / 2) * (0.25 + rnd() * 0.85) - 0.35;
        const len = (7 + rnd() * 9) * s;
        const off = (rnd() - 0.5) * 6 * s;
        const sx = x - Math.sin(a) * off;
        const sy = y + Math.cos(a) * off;
        const seg = `M${f(sx)},${f(sy)}l${f(Math.cos(ang) * len)},${f(Math.sin(ang) * len)}`;
        const r = rnd();
        if (r < 0.38) dark += seg;
        else if (r < 0.78) mid += seg;
        else if (r < 0.95) light += seg;
        else frost += seg;
      }
    }

    for (let b = 0; b < 3; b++) {
      const [x, y] = pt(0.15 + rnd() * 0.7);
      for (let q = 0; q < 2; q++) {
        const bx = x + (rnd() - 0.5) * 6 * s;
        const by = y + (rnd() - 0.5) * 6 * s;
        const br = (2.1 + rnd()) * s;
        berries += `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(br)}" fill="#c8102e"/><circle cx="${f(bx - br * 0.35)}" cy="${f(by - br * 0.35)}" r="${f(br * 0.32)}" fill="#fff" opacity=".7"/>`;
      }
    }

    const mL = Math.max(4, Math.round(sw / (38 * s)));
    for (let k = 0; k < mL; k++) {
      const t = (k + 0.5) / mL;
      const [x, y] = pt(t);
      const a = tan(t);
      const ci = (i * mL + k) % LIGHTS.length;
      const deg = (a * 180) / Math.PI + (k % 2 === 1 ? 180 : 0);
      lights +=
        `<g transform="translate(${f(x)},${f(y)}) rotate(${f(deg)})"><g class="xl" style="animation-delay:${f(-rnd() * 3)}s;animation-duration:${f(1.4 + rnd() * 1.6)}s">` +
        `<circle cx="0" cy="${f(8 * s)}" r="${f(13 * s)}" fill="url(#${p}-g${ci})"/>` +
        `<rect x="${f(-2.1 * s)}" y="${f(0.5 * s)}" width="${f(4.2 * s)}" height="${f(3.8 * s)}" rx="${f(s)}" fill="#26352b"/>` +
        `<ellipse cx="0" cy="${f(8.8 * s)}" rx="${f(3.4 * s)}" ry="${f(5.2 * s)}" fill="${LIGHTS[ci]}"/>` +
        `<ellipse cx="${f(-1 * s)}" cy="${f(7.5 * s)}" rx="${f(0.9 * s)}" ry="${f(2 * s)}" fill="#fff" opacity=".75"/></g></g>`;
    }

    // Bauble hanging at center of swag
    const [bx, by] = pt(0.5);
    const orn = ornament(
      p,
      {
        r: (i % 2 === 0 ? 12.5 : 10.5) * s,
        len: (i % 2 ? 20 : 11) * s,
        color: COLORS[i % COLORS.length],
        deco: DECOS[i % DECOS.length],
        tw: 0.9,
      },
      rnd
    );
    ballsS += `<g class="xs" style="transform-origin:${f(bx)}px ${f(by)}px;animation-delay:${f(-rnd() * 4)}s;animation-duration:${f(2.8 + rnd() * 1.6)}s"><g transform="translate(${f(bx)},${f(by)})">${orn.svg}</g></g>`;
  }

  for (let i = 0; i <= n; i++) bowsS += bow(p, i * sw, top + 2 * s, 0.82 * s);

  const lw = (w) => f(w * s);
  const body =
    ballsS +
    `<path d="${base}" fill="none" stroke="#163b23" stroke-width="${lw(11)}" stroke-linecap="round"/>` +
    `<path d="${dark}" stroke="#1d5530" stroke-width="${lw(2)}" stroke-linecap="round" fill="none"/>` +
    `<path d="${mid}" stroke="#2c7a43" stroke-width="${lw(1.8)}" stroke-linecap="round" fill="none"/>` +
    `<path d="${light}" stroke="#4fa35f" stroke-width="${lw(1.5)}" stroke-linecap="round" fill="none"/>` +
    `<path d="${frost}" stroke="#eaf6ef" stroke-width="${lw(1.5)}" stroke-linecap="round" fill="none" opacity=".9"/>` +
    berries +
    bowsS +
    lights;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(width)} ${H}" class="w-full h-auto block overflow-visible" aria-hidden="true">${defs(p)}${body}</svg>`;
}

export function buildHangingOrnaments() {
  const items = [
    { left: 6, len: 50, r: 20, color: 'red', deco: 'band' },
    { left: 13, len: 115, r: 24, color: 'gold', deco: 'glitter' },
    { left: 86, len: 65, r: 22, type: 'star' },
    { left: 92, len: 130, r: 26, color: 'green', deco: 'snow' },
    { left: 97, len: 75, r: 20, type: 'finial', color: 'wine' },
  ];

  return items.map((o, idx) => {
    const p = `xmhang_${idx}_${++uid}`;
    const rnd = mulberry32(41 + idx * 17);
    const orn = ornament(p, { ...o, thread: '#e3c47a', tw: 1.3 }, rnd);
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

    const count = 7 + rIdx * 2;
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const px = (1 - t) ** 2 * xL + 2 * (1 - t) * t * cx + t * t * xR;
      const py = (1 - t) ** 2 * row.y0 + 2 * (1 - t) * t * cY + t * t * row.y1;
      pearlsSvg += `<circle cx="${f(px)}" cy="${f(py)}" r="2.6" fill="#fff6cf" stroke="#a87532" stroke-width=".6"/>`;

      if (i < count) {
        const lt = (i + 0.5) / count;
        const lx = (1 - lt) ** 2 * xL + 2 * (1 - lt) * lt * cx + lt * lt * xR;
        const ly = (1 - lt) ** 2 * row.y0 + 2 * (1 - lt) * lt * cY + lt * lt * row.y1 - 4;
        const ci = (rIdx * 5 + i) % LIGHTS.length;
        treeLightsSvg +=
          `<g class="xl" style="animation-delay:${f(-rnd() * 3)}s;animation-duration:${f(1.2 + rnd() * 1.6)}s">` +
          `<circle cx="${f(lx)}" cy="${f(ly)}" r="12" fill="url(#${p}-g${ci})"/>` +
          `<circle cx="${f(lx)}" cy="${f(ly)}" r="3.4" fill="${LIGHTS[ci]}"/>` +
          `<circle cx="${f(lx - 1)}" cy="${f(ly - 1)}" r="1.2" fill="#fff" opacity=".85"/>` +
          `</g>`;
      }
    }
  });

  const treeOrnaments = [
    { x: 182, y: 112, r: 10, color: 'red', deco: 'band' },
    { x: 222, y: 128, r: 9.5, color: 'gold', deco: 'glitter' },
    { x: 158, y: 168, r: 12, color: 'gold', deco: 'snow' },
    { x: 204, y: 176, r: 11, color: 'red', deco: 'zigzag' },
    { x: 244, y: 184, r: 11.5, color: 'silver', deco: 'lines' },
    { x: 138, y: 232, r: 13, color: 'wine', deco: 'band' },
    { x: 182, y: 244, r: 12.5, color: 'blue', deco: 'snow' },
    { x: 226, y: 238, r: 13.5, color: 'red', deco: 'glitter' },
    { x: 266, y: 252, r: 11.5, color: 'gold', deco: 'band' },
    { x: 118, y: 306, r: 14, color: 'red', deco: 'snow' },
    { x: 162, y: 318, r: 13, color: 'gold', deco: 'lines' },
    { x: 206, y: 308, r: 14.5, color: 'silver', deco: 'band' },
    { x: 248, y: 322, r: 13, color: 'wine', deco: 'glitter' },
    { x: 286, y: 310, r: 12.5, color: 'green', deco: 'zigzag' },
    { x: 104, y: 376, r: 14.5, color: 'gold', deco: 'band' },
    { x: 148, y: 388, r: 15, color: 'red', deco: 'glitter' },
    { x: 198, y: 382, r: 14, color: 'blue', deco: 'snow' },
    { x: 244, y: 392, r: 15, color: 'gold', deco: 'zigzag' },
    { x: 294, y: 380, r: 14, color: 'red', deco: 'band' },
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
    `<circle cx="${cx}" cy="${starY}" r="52" fill="url(#${p}-starglow)" class="xl"/>` +
    `<polygon points="${sPts.join(' ')}" fill="url(#${p}-star)" stroke="#b8821e" stroke-width="1.4" stroke-linejoin="round"/>` +
    `<polygon points="${sInPts.join(' ')}" fill="#fffbe6" opacity=".55"/>` +
    `<circle cx="${cx}" cy="${starY}" r="4.5" fill="#ffffff"/>` +
    `</g>`;

  const customDefs = defs(p).replace(
    '</defs>',
    `<linearGradient id="${p}-tier-0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8548"/><stop offset=".55" stop-color="#1c5c30"/><stop offset="1" stop-color="#0f381c"/></linearGradient>` +
      `<linearGradient id="${p}-tier-1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27733e"/><stop offset=".55" stop-color="#174f28"/><stop offset="1" stop-color="#0c2f17"/></linearGradient>` +
      `<linearGradient id="${p}-trunk" x1="0" x2="1"><stop offset="0" stop-color="#3b2210"/><stop offset=".45" stop-color="#6e4121"/><stop offset="1" stop-color="#2d180a"/></linearGradient>` +
      `<radialGradient id="${p}-snowbase" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".7" stop-color="#dfece5" stop-opacity=".75"/><stop offset="1" stop-color="#dfece5" stop-opacity="0"/></radialGradient>` +
      `<filter id="${p}-drop" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#000" flood-opacity=".38"/></filter>` +
      `</defs>`
  );

  const trunkAndBase =
    `<ellipse cx="${cx}" cy="442" rx="165" ry="20" fill="url(#${p}-snowbase)"/>` +
    `<rect x="${cx - 22}" y="395" width="44" height="46" rx="6" fill="url(#${p}-trunk)" stroke="#241206" stroke-width="1.5"/>` +
    `<path d="M${cx - 48},432 L${cx + 48},432 L${cx + 38},452 L${cx - 38},452 Z" fill="#8c1424" stroke="#d8aa63" stroke-width="2"/>`;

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
