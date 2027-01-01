// Original artwork for the still images. Every function returns an SVG string.
// Text carries data-w/data-h; the exporter sizes it to fill that box once the font has loaded.

const looks = {
  violet: { a: '#7c3cff', b: '#2a0f86', c: '#14063f', hi: '#ff5fd2', text: '#ffffff', band: '#ffd92e', bandText: '#1b0a4d', foil: '#c9b5ff' },
  japan: { a: '#ffffff', b: '#f5ece2', c: '#e4d3c4', hi: '#d9152b', text: '#ffffff', band: '#d9152b', bandText: '#ffffff', foil: '#d9152b' },
  gold: { a: '#3a3226', b: '#17130d', c: '#070605', hi: '#f3c04b', text: '#ffe08a', band: '#f3c04b', bandText: '#17130d', foil: '#f0cf7d' },
  retro: { a: '#ff9b42', b: '#c8472a', c: '#5b1f2b', hi: '#ffe2a0', text: '#fff3d6', band: '#1f6f72', bandText: '#fff3d6', foil: '#ffdca0' },
  mix: { a: '#12b8a6', b: '#0b5f8a', c: '#0a2350', hi: '#ff7a2f', text: '#ffffff', band: '#ff7a2f', bandText: '#ffffff', foil: '#a5f5e6' },
  blue: { a: '#2f9bff', b: '#1247c9', c: '#0a1f6b', hi: '#7fe9ff', text: '#ffffff', band: '#ffffff', bandText: '#0f2f96', foil: '#b9dcff' },
  red: { a: '#ff5a3c', b: '#cf1120', c: '#5c0618', hi: '#ffc13b', text: '#ffffff', band: '#111111', bandText: '#ffffff', foil: '#ffc4b5' },
  green: { a: '#3fd07c', b: '#0d8350', c: '#06382d', hi: '#d8ff5f', text: '#ffffff', band: '#111111', bandText: '#ffffff', foil: '#c4f7d5' },
  ghost: { a: '#8d99b3', b: '#535f7c', c: '#2b344c', hi: '#dfe7f8', text: '#ffffff', band: '#ffd92e', bandText: '#1c2336', foil: '#dfe6f4' },
  ghostRed: { a: '#9a9a9f', b: '#5f5f66', c: '#2e2e34', hi: '#e8e8ea', text: '#ffffff', band: '#e0182b', bandText: '#ffffff', foil: '#e6e6e9' },
};

let serial = 0;
const text = (value, x, y, w, h, fill, extra = '') =>
  `<text x="${x}" y="${y}" data-w="${w}" data-h="${h}" text-anchor="middle" fill="${fill}" ${extra}>${value}</text>`;
const slab = (x, y, w, h, fill, lean = 0.16) => {
  const d = h * lean / 2;
  return `<polygon points="${x + d},${y} ${x + w + d},${y} ${x + w - d},${y + h} ${x - d},${y + h}" fill="${fill}"/>`;
};
const burst = (cx, cy, outer, inner, points, turn = 0) => Array.from({ length: points * 2 }, (_, i) => {
  const r = i % 2 ? inner : outer;
  const t = Math.PI * i / points + turn;
  return `${(cx + Math.sin(t) * r).toFixed(1)},${(cy - Math.cos(t) * r).toFixed(1)}`;
}).join(' ');

// Emblems for the non-mystery packs, drawn in a box about 240 wide around 0,0.
const emblems = {
  blue: '<path d="M-70-96H70L124-26L0 120L-124-26Z"/><path d="M-124-26H124M-70-96L-40-26L0 120L40-26L70-96" fill="none" stroke="#0a1f6b" stroke-width="12" stroke-linejoin="round"/>',
  red: '<path d="M-124 84L-136-66L-66-8L0-112L66-8L136-66L124 84Z"/><path d="M-118 48H118" stroke="#5c0618" stroke-width="14"/>',
  green: '<path d="M30-124A124 124 0 1 0 118 52A100 100 0 0 1 30-124Z"/><path d="M78-76L90-44L122-32L90-20L78 12L66-20L34-32L66-44Z"/>',
  gold: `<polygon points="${burst(0, 0, 136, 58, 5)}"/>`,
  japan: Array.from({ length: 5 }, (_, i) => `<path transform="rotate(${i * 72})" d="M0-10C-62-50-52-112-16-128L0-108L16-128C52-112 62-50 0-10Z"/>`).join(''),
};

// One sealed foil pack, 480 x 860, centered on 0,0.
function pack({ look, lines, mystery = true }) {
  const p = looks[look];
  const id = `p${serial++}`;
  const teeth = 20;
  const step = 480 / teeth;
  const top = Array.from({ length: teeth }, (_, i) => `L${-240 + step * (i + 0.5)} -430L${-240 + step * (i + 1)} -418`).join('');
  const bottom = Array.from({ length: teeth }, (_, i) => `L${240 - step * (i + 0.5)} 430L${240 - step * (i + 1)} 418`).join('');
  const body = `M-240 -418${top}C232 -300 232 300 240 418${bottom}C-232 300 -232 -300 -240 -418Z`;
  const crimp = (y) => `<rect x="-240" y="${y}" width="480" height="52" fill="url(#${id}f)"/>${Array.from({ length: 40 }, (_, i) => `<path d="M${-234 + i * 12} ${y}v52" stroke="#000" stroke-opacity=".16" stroke-width="3"/>`).join('')}`;
  const japan = look === 'japan';
  let art = '';
  if (japan) {
    const wave = [];
    for (let row = 0; row < 10; row++) for (let col = -3; col <= 3; col++) {
      const x = col * 96 + (row % 2 ? 48 : 0);
      const y = 190 + row * 25;
      wave.push([46, 32, 18].map((r, i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? '#fff' : '#1d3b7a'}" stroke="#fff" stroke-width="3"/>`).join(''));
    }
    art = `<circle cx="0" cy="-95" r="176" fill="${p.hi}"/>${wave.join('')}`;
  } else {
    const rays = Array.from({ length: 12 }, (_, i) => `<path d="M0 -40L${Math.sin(i * Math.PI / 6) * 700 - Math.cos(i * Math.PI / 6) * 90} ${-40 - Math.cos(i * Math.PI / 6) * 700 - Math.sin(i * Math.PI / 6) * 90}L${Math.sin(i * Math.PI / 6) * 700 + Math.cos(i * Math.PI / 6) * 90} ${-40 - Math.cos(i * Math.PI / 6) * 700 + Math.sin(i * Math.PI / 6) * 90}Z"/>`).join('');
    art = `<g fill="${p.hi}" opacity=".2">${rays}</g><circle cx="0" cy="-60" r="215" fill="${p.hi}" opacity=".28"/><polygon points="${burst(0, -60, 205, 150, 14)}" fill="${p.c}" opacity=".55"/>`;
  }
  const glyph = mystery
    ? text('?', 0, japan ? -95 : -60, 260, japan ? 220 : 275, p.text, japan ? '' : `stroke="${p.c}" stroke-width="26" paint-order="stroke" stroke-linejoin="round"`)
    : `<g transform="translate(0 ${japan ? -95 : -60}) scale(1.1)" fill="${p.text}" stroke="none">${emblems[look]}</g>`;
  const label = lines
    ? `<g transform="rotate(-4 0 245)">${slab(-216, 150, 432, 108, japan ? '#111' : '#0b0b12')}${text(lines[0], 0, 204, 385, 74, '#fff')}${slab(-216, 262, 432, 76, p.band)}${text(lines[1], 0, 300, 385, 52, p.bandText)}</g>`
    : `<g transform="rotate(-4 0 245)">${slab(-216, 190, 432, 92, '#0b0b12')}${text('TRADING CARDS', 0, 236, 380, 54, '#fff')}</g>`;
  const kana = japan ? `<text x="0" y="-318" class="kana" text-anchor="middle" fill="#111" font-size="50">${mystery ? 'ミステリーパック' : 'ブースターパック'}</text>` : '';
  return `<defs>
    <linearGradient id="${id}b" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset=".55" stop-color="${p.b}"/><stop offset="1" stop-color="${p.c}"/></linearGradient>
    <linearGradient id="${id}f" x1="0" x2="1"><stop offset="0" stop-color="${p.foil}"/><stop offset=".25" stop-color="#fff"/><stop offset=".5" stop-color="${p.foil}"/><stop offset=".75" stop-color="#fff"/><stop offset="1" stop-color="${p.foil}"/></linearGradient>
    <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".1" stop-color="#fff" stop-opacity=".3"/><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
    <clipPath id="${id}c"><path d="${body}"/></clipPath></defs>
    <g clip-path="url(#${id}c)"><rect x="-240" y="-430" width="480" height="860" fill="url(#${id}b)"/>${art}${glyph}${kana}${label}
    <path d="M-60 -430L60 -430L-240 130L-240 -90Z" fill="#fff" opacity=".13"/><path d="M110 -430L140 -430L-240 285L-240 230Z" fill="#fff" opacity=".13"/>
    ${crimp(-430)}${crimp(378)}<rect x="-240" y="-430" width="480" height="860" fill="url(#${id}s)"/></g>
    <path d="${body}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/>`;
}

const at = (x, y, scale, turn, inner) => `<g filter="url(#shadow)"><g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${inner}</g></g>`;
const shadow = '<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#000" flood-opacity=".38"/></filter>';

const fans = {
  1: [[500, 490, 1.07, 0]],
  2: [[360, 485, 0.92, -9], [630, 505, 0.95, 7]],
  3: [[290, 525, 0.78, -13], [710, 525, 0.78, 13], [500, 490, 0.92, 0]],
  5: [[245, 560, 0.62, -20], [755, 560, 0.62, 20], [365, 520, 0.74, -10], [635, 520, 0.74, 10], [500, 490, 0.86, 0]],
};

const mysteryCard = (p, x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${p.b}" stroke="${p.hi}" stroke-width="12"/>
  <polygon points="${burst(x + w / 2, y + h / 2, w * 0.43, w * 0.32, 14)}" fill="${p.a}"/>${text('?', x + w / 2, y + h / 2, w * 0.6, w * 0.56, p.text, `stroke="${p.c}" stroke-width="20" paint-order="stroke"`)}`;
const plate = (p, lines, x, y, w) => `<g transform="rotate(-4 ${x + w / 2} ${y + 90})">${slab(x, y, w, 110, '#0b0b12')}${text(lines[0], x + w / 2, y + 55, w * 0.88, 74, '#fff')}${slab(x, y + 114, w, 78, p.band)}${text(lines[1], x + w / 2, y + 153, w * 0.88, 52, p.bandText)}</g>`;
const holder = (p, x, y, w, h, inner = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#e8f4ff" fill-opacity=".82" stroke="#9bb9d8" stroke-width="7"/>${inner}<path d="M${x + w * 0.3} ${y + 8}H${x + w * 0.55}L${x + 8} ${y + h * 0.6}V${y + h * 0.3}Z" fill="#fff" opacity=".4"/>`;

export function iconSvg(icon) {
  const p = looks[icon.look];
  let art = '';
  if (icon.art === 'packs') {
    art = fans[icon.count].map(([x, y, s, r]) => at(x, y, s, r, pack(icon))).join('');
    if (icon.count > 1) {
      art += `<g filter="url(#shadow)"><polygon points="${burst(820, 190, 160, 130, 18)}" fill="#e0182b" stroke="#fff" stroke-width="12" stroke-linejoin="round"/>${text(`×${icon.count}`, 815, 190, 190, 125, '#fff')}</g>`;
    }
  } else if (icon.art === 'box') {
    art = `<g filter="url(#shadow)"><path d="M110 330L500 210L890 330L500 460Z" fill="${p.a}"/><path d="M110 330L500 460V930L110 780Z" fill="${p.b}"/><path d="M890 330L500 460V930L890 780Z" fill="${p.c}"/>
      <path d="M265 282L655 408V872L735 842V380L345 258Z" fill="${p.band}"/></g>
      <g transform="translate(305 570) skewY(18)">${text('?', 0, 0, 260, 235, p.text)}</g>
      <g filter="url(#shadow)">${plate(p, icon.lines, 150, 720, 700)}</g>
      <g filter="url(#shadow)" fill="${p.hi}"><path d="M500 320C420 120 260 120 270 210C280 290 420 320 500 320Z"/><path d="M500 320C580 120 740 120 730 210C720 290 580 320 500 320Z"/><circle cx="500" cy="312" r="44" fill="${p.band}"/></g>`;
  } else if (icon.art === 'single') {
    art = at(500, 480, 1, 5, holder(p, -310, -440, 620, 880, mysteryCard(p, -262, -385, 524, 735))) + `<g filter="url(#shadow)">${plate(p, icon.lines, 150, 745, 700)}</g>`;
  } else if (icon.art === 'slab') {
    art = at(500, 490, 1, 0, holder(p, -320, -460, 640, 920, `<rect x="-275" y="-418" width="550" height="140" rx="12" fill="${p.c}" stroke="${p.hi}" stroke-width="8"/>${text('GRADED', -65, -348, 320, 74, p.text)}${text('?', 205, -348, 90, 96, p.hi)}${mysteryCard(p, -235, -240, 470, 640)}`)) + `<g filter="url(#shadow)">${plate(p, icon.lines, 150, 760, 700)}</g>`;
  } else {
    const thick = icon.art === 'toploaders';
    const stack = [[330, 470, -13], [415, 460, -6], [500, 455, 1], [585, 460, 8], [670, 470, 15]];
    art = stack.map(([x, y, r], i) => at(x, y, 1, r, holder(p, -235, -350, 470, 700, i === 4 || thick ? `<path d="M-235 -270H235" stroke="#9bb9d8" stroke-width="${thick ? 12 : 4}"/>` : ''))).join('')
      + `<g filter="url(#shadow)">${plate({ ...p, band: p.b, bandText: '#fff' }, icon.lines, 110, 690, 780)}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000"><defs>${shadow}</defs>${art}</svg>`;
}

const headerLooks = {
  classic: { bg: ['#ffffff', '#efefef'], dot: '#c9c9c9', stripe: ['#e10613', '#0b0b0b'], small: '#0b0b0b', big: '#e10613', smallText: '#fff', bigText: '#fff', tag: '#0b0b0b', bullet: '#e10613', star: ['#e10613', '#0b0b0b'] },
  electric: { bg: ['#1fb6ff', '#1a1fb8'], dot: '#7fe9ff', stripe: ['#ffe336', '#ff4925'], small: '#0a0d50', big: '#ffe336', smallText: '#fff', bigText: '#1d1a9c', tag: '#fff', bullet: '#ffe336', star: ['#ffe336', '#ff4925'] },
  gold: { bg: ['#2b241a', '#080705'], dot: '#8a6a2a', stripe: ['#f3c04b', '#8a6420'], small: '#fff4d6', big: '#f3c04b', smallText: '#17130d', bigText: '#17130d', tag: '#ffe9b0', bullet: '#f3c04b', star: ['#f3c04b', '#6d4d16'] },
  mystery: { bg: ['#6a2bea', '#1a0852'], dot: '#c68bff', stripe: ['#ff5fd2', '#ffd92e'], small: '#12053b', big: '#ffd92e', smallText: '#fff', bigText: '#2a0f86', tag: '#fff', bullet: '#ffd92e', star: ['#ffd92e', '#ff5fd2'] },
  japan: { bg: ['#fffaf3', '#f1e4d6'], dot: '#dcc3b0', stripe: ['#d9152b', '#1d3b7a'], small: '#1d3b7a', big: '#d9152b', smallText: '#fff', bigText: '#fff', tag: '#15244a', bullet: '#d9152b', star: ['#1d3b7a', '#d9152b'] },
};

export function headerSvg(header, machine) {
  const { width: W, height: H } = machine;
  const c = headerLooks[header.look];
  const wide = machine.id === 'vtm';
  // Headline block is drawn 760 x 540, then placed; packs are [x, y, scale, turn], front pack last.
  const place = wide ? 'translate(84 178) rotate(-6.5) scale(1.08)' : 'translate(40 148) rotate(-6.5) scale(.72)';
  const fan = wide ? [[1185, 425, 0.66, -13], [1690, 425, 0.66, 13], [1437, 400, 0.79, 0]] : [[678, 505, 0.38, -10], [898, 505, 0.38, 10], [788, 470, 0.52, 0]];
  const star = wide ? [1437, 400, 400, 285] : [788, 430, 300, 205];
  const streak = (x, y, w, h, fill, o = 1) => `<polygon points="${x},${y + h} ${x + w * 0.12},${y + h * 0.35} ${x + w * 0.06},${y + h * 0.3} ${x + w},${y} ${x + w},${y + h * 0.55} ${x + w * 0.2},${y + h * 0.8}" fill="${fill}" opacity="${o}"/>`;
  const stripes = `<g transform="rotate(${wide ? -6.5 : -20} ${W / 2} ${H / 2})">
    <rect x="${-W * 0.2}" y="${H * (wide ? 0.52 : 0.74)}" width="${W * 1.4}" height="${H * 0.075}" fill="${c.stripe[0]}"/>
    <rect x="${-W * 0.2}" y="${H * (wide ? 0.61 : 0.83)}" width="${W * 1.4}" height="${H * 0.045}" fill="${c.stripe[1]}"/>
    <rect x="${-W * 0.2}" y="${H * (wide ? 0.67 : 0.89)}" width="${W * 1.4}" height="${H * 0.014}" fill="${c.stripe[0]}"/></g>`;
  const haze = Array.from({ length: 9 }, (_, i) => `<g transform="rotate(-35 ${i * W / 8} ${(i * 37 % 10) / 10 * H})">${streak(i * W / 8 - 160, (i * 37 % 10) / 10 * H, 420, 26, c.dot, 0.28)}</g>`).join('');
  const tag = header.tagline.join(' <tspan class="dot">•</tspan> ').replaceAll('class="dot"', `fill="${c.bullet}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${shadow}
    <radialGradient id="bg" cx=".7" cy=".45" r=".9"><stop offset="0" stop-color="${c.bg[0]}"/><stop offset="1" stop-color="${c.bg[1]}"/></radialGradient>
    <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="4.4" fill="${c.dot}"/></pattern>
    <radialGradient id="fade1" cx="0" cy="0" r=".34"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <radialGradient id="fade2" cx="1" cy="1" r=".34"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="m1"><rect width="${W}" height="${H}" fill="url(#fade1)"/></mask><mask id="m2"><rect width="${W}" height="${H}" fill="url(#fade2)"/></mask></defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>${haze}
    <rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#m1)"/><rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#m2)"/>
    ${stripes}
    <polygon points="${burst(star[0], star[1], star[2], star[3], 16, 0.1)}" fill="${c.star[1]}"/><polygon points="${burst(star[0], star[1], star[2] * 0.93, star[3] * 0.93, 16, 0.1)}" fill="${c.star[0]}"/>
    ${fan.map(([x, y, s, r], i) => at(x, y, s, r, pack({ look: header.packs[[0, 2, 1][i]], mystery: Boolean(header.mystery), lines: header.look === 'mystery' ? ['MYSTERY', 'PACK'] : header.look === 'japan' ? ['JAPANESE', 'BOOSTER PACK'] : null }))).join('')}
    <g transform="${place}">
      ${slab(0, 104, 770, 242, c.big)}${slab(88, 0, 300, 124, c.small)}${slab(62, 326, 660, 140, c.small)}
      ${text(header.lines[0], 238, 60, 240, 90, c.smallText)}${text(header.lines[1], 385, 224, 690, 186, c.bigText)}${text(header.lines[2], 392, 396, 590, 100, c.smallText)}
      ${text(tag, wide ? 385 : 322, 508, wide ? 660 : 540, 40, c.tag)}
    </g></svg>`;
}
