// Layouts for the still images. Each function returns an HTML string for export-stills.mjs.

const RED = '#dd1a1a';
const BLACK = '#111';

// Packs sold by language get a colored circle; plain mystery packs have none.
const languages = {
  english: { color: '#1f55d6', top: 112, size: 480 },
  japanese: { color: RED, top: 148, size: 460, heading: 'ミステリーパック' },
};

export const stillCss = `
  *{box-sizing:border-box;margin:0}body{font-family:Anton}
  .a{position:absolute}.label{position:absolute;white-space:nowrap}
  .label span{display:block;width:max-content;color:#fff}
  .photo{position:absolute;box-shadow:0 4px 8px #0005,0 20px 40px #0004}`;

// Zigzag top and bottom edges of a sealed pack.
const teeth = 22;
const edge = (from, flat, tip) => Array.from({ length: teeth + 1 }, (_, i) => {
  const step = from ? teeth - i : i;
  return `${step * 100 / teeth}% ${step % 2 ? tip : flat}%`;
});
const zigzag = `polygon(${[...edge(false, 1.3, 0), ...edge(true, 98.7, 100)].join(',')})`;

// One black pack, 532 x 1020, centered on x, y.
function pack({ x, y, scale = 1, turn = 0, language, lines, shadow }) {
  const look = languages[language];
  const crimp = (side) => `<div class="a" style="left:0;right:0;${side}:0;height:52px;background:repeating-linear-gradient(90deg,#0000 0 8px,#333 8px 10px)"></div>`;
  const mark = look
    ? `${look.heading ? `<div class="a" style="left:0;right:0;top:76px;text-align:center;font:48px/1 Dela;color:#fff">${look.heading}</div>` : ''}
       <div class="a" style="left:${261 - look.size / 2}px;top:${look.top}px;width:${look.size}px;height:${look.size}px;border-radius:50%;background:${look.color}"></div>
       <div class="a" style="left:0;right:0;top:${look.top + look.size / 2 - 243}px;text-align:center;font-size:${look.size * 0.93}px;line-height:${486 / (look.size * 0.93)};color:#fff">?</div>`
    : '<div class="a" style="left:0;right:0;top:40px;text-align:center;font-size:690px;line-height:1;color:#fff">?</div>';
  const label = lines ? `<div class="label" style="left:50%;top:${look ? 664 : 672}px;transform:translateX(-50%) rotate(-6deg)">
      <span style="background:${look ? '#fff' : RED};color:${look ? BLACK : '#fff'};font-size:${look ? 114 : 126}px;line-height:1.24;padding:0 32px">${lines[0]}</span>
      <span style="background:${look ? look.color : '#fff'};color:${look ? '#fff' : BLACK};font-size:70px;line-height:1.34;padding:0 32px;margin-left:auto;margin-right:${look ? 0 : 44}px">${lines[1]}</span></div>` : '';
  return `<div class="a" style="left:${x - 266}px;top:${y - 510}px;width:532px;height:1020px;transform:rotate(${turn}deg) scale(${scale})${shadow ? ';filter:drop-shadow(0 0 9px #0009)' : ''}">
    <div class="a" style="inset:0;background:#565656;clip-path:${zigzag}"></div>
    <div class="a" style="inset:5px;background:#161616;clip-path:${zigzag}">${crimp('top')}${crimp('bottom')}${mark}</div>${label}</div>`;
}

// A graded card in a clear hard case, 511 x 986, centered in the frame. The design is
// generic on purpose: no grading company's label, and no grade or serial number.
function slab({ lines }) {
  const box = (left, top, width, height, rest, inner = '') => `<div class="a" style="left:${left}px;top:${top}px;width:${width}px;height:${height}px;${rest}">${inner}</div>`;
  const plate = box(42, 42, 427, 178, `background:linear-gradient(90deg,#fff 282px,${BLACK} 282px) border-box;border:3px solid ${BLACK};border-radius:8px;overflow:hidden`,
    `<div class="a" style="left:20px;top:22px;font-size:76px;line-height:1;color:${BLACK}">GRADED</div>
     <div class="a" style="left:21px;top:112px;font-size:32px;line-height:1;letter-spacing:1px;color:${RED}">MYSTERY CARD</div>
     <div class="a" style="right:0;top:0;width:142px;height:100%;color:#fff;text-align:center">
       <div style="font-size:24px;line-height:1;letter-spacing:2px;margin-top:18px">GRADE</div><div style="font-size:112px;line-height:1.08">?</div></div>`);
  const card = box(42, 262, 427, 598, 'background:#161616;border:10px solid #fff;outline:3px solid #b4bec7;border-radius:20px;overflow:hidden',
    '<div class="a" style="left:0;right:0;top:-2px;text-align:center;font-size:440px;line-height:1;color:#fff">?</div>');
  const label = `<div class="label" style="left:262px;top:694px;transform:translateX(-50%) rotate(-6deg)">
      <span style="background:${RED};font-size:118px;line-height:1.24;padding:0 28px">${lines[0]}</span>
      <span style="background:#fff;color:${BLACK};font-size:60px;line-height:1.34;padding:0 26px;margin-left:auto;margin-right:10px;outline:3px solid ${BLACK}">${lines[1]}</span></div>`;
  return box(7, 7, 511, 986, 'background:#e3e9ee;border:4px solid #8f9ba6;border-radius:30px',
    box(10, 10, 483, 958, 'border:3px solid #fff;border-radius:20px')
    + box(-4, -4, 511, 986, '', plate + card + label));
}

// Fills the 525 x 1000 frame with a sliver of margin. Bundles are a stepped stack, which
// keeps the same outline shape as a single pack; a fan would leave empty space.
export function iconHtml(icon) {
  const { count, language, lines } = icon;
  if (icon.slab) return slab(icon);
  const full = 0.972;
  if (count === 1) return pack({ x: 262.5, y: 500, scale: full, language, lines });
  const scale = full * 0.8;
  const spare = [532 * (full - scale) / 2, 1020 * (full - scale) / 2];
  return Array.from({ length: count }, (_, i) => {
    const step = 1 - 2 * i / (count - 1); // 1 = back pack, top right; -1 = front pack, bottom left
    return pack({ x: 262.5 + spare[0] * step, y: 500 - spare[1] * step, scale, language, lines: i === count - 1 && lines, shadow: i > 0 });
  }).join('');
}

// Repeatable random numbers, so every export is identical.
function random(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

// A dry-brush stroke: many thin bristles with uneven ends. Runs right from x, y.
function stroke({ x, y, length, width, color, seed, ragged = 0.3, opacity = 1 }) {
  const next = random(seed);
  const bristle = 3;
  let start = 0.5;
  let end = 0.5;
  const marks = [];
  for (let offset = 0; offset < width; offset += bristle) {
    start = Math.min(1, Math.max(0, start + (next() - 0.5) * 0.9));
    end = Math.min(1, Math.max(0, end + (next() - 0.5) * 0.9));
    const left = x + start * length * ragged;
    const right = x + length - end * length * ragged;
    marks.push(`M${left.toFixed(1)} ${y + offset}L${right.toFixed(1)} ${y + offset + 0.4}V${y + offset + bristle + 0.6}H${(left + 14).toFixed(1)}Z`);
  }
  return `<path d="${marks.join('')}" fill="${color}" opacity="${opacity}"/>`;
}

function backdrop(W, H, wide) {
  const next = random(77);
  const turned = (angle, x, y, inner) => `<g transform="translate(${x} ${y}) rotate(${angle})">${inner}</g>`;
  const count = wide ? 15 : 11;
  const streaks = Array.from({ length: count }, (_, i) => turned(-38, (i / count) * W * 1.1 - 60, next() * H * 1.1,
    stroke({ x: 0, y: 0, length: 240 + next() * 300, width: 10 + next() * 26, color: '#d5d5d5', seed: 100 + i * 31, ragged: 0.45, opacity: 0.35 + next() * 0.35 }))).join('');
  // Red, black, red bands that come in from both sides and pass behind the headline and packs.
  const bands = (length, k, seed) => stroke({ x: 0, y: 0, length, width: 54 * k, color: RED, seed, ragged: 0.16 })
    + stroke({ x: -length * 0.04, y: 60 * k, length: length * 1.02, width: 40 * k, color: BLACK, seed: seed + 9, ragged: 0.2 })
    + stroke({ x: length * 0.03, y: 108 * k, length: length * 0.94, width: 12 * k, color: RED, seed: seed + 21, ragged: 0.2 });
  const stripes = wide
    ? turned(-7, -150, 462, bands(620, 1.05, 5)) + turned(-9, 1560, 372, bands(560, 1.15, 42))
    : turned(-17, -120, 434, bands(470, 0.8, 5)) + turned(-17, 760, 262, bands(460, 0.95, 42)) + turned(-24, 250, 742, bands(620, 0.7, 63));
  const dots = (id, cx, cy) => `<radialGradient id="g${id}" cx="${cx}" cy="${cy}" r="${wide ? 0.24 : 0.3}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="m${id}"><rect width="${W}" height="${H}" fill="url(#g${id})"/></mask>`;
  const fill = (id) => `<rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#m${id})"/>`;
  return `<svg class="a" style="left:0;top:0" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
    <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="6.5" cy="6.5" r="3.6" fill="#bdbdbd"/></pattern>${dots(1, 0, 0)}${dots(2, 1, 1)}</defs>
    <rect width="${W}" height="${H}" fill="#fff"/>${streaks}${fill(1)}${fill(2)}${stripes}</svg>`;
}

export function headerHtml(header, machine) {
  const { width: W, height: H } = machine;
  const wide = machine.id === 'vtm';
  // [left, top, scale] for the headline; [left, top, height, turn] for each pack.
  const [left, top, scale] = wide ? [84, 146, 2] : [26, 210, 1];
  const places = wide
    ? [[1000, 144, 540, -9], [1500, 144, 540, 9], [1244, 100, 610, 0]]
    : [[474, 208, 330, -9], [792, 208, 330, 9], [630, 182, 374, 0]];
  // `above` adds room for the accent on É, which is taller than the other letters.
  const line = (text, color, size, height, pad, indent, above = 0) => `<span style="background:${color};font-size:${size}px;line-height:${height};padding:${above}px ${pad}px 0;margin-left:${indent}px">${text}</span>`;
  const tagline = `<div style="margin:12px 0 0 30px;font-size:${wide ? 25 : 26}px;line-height:1.2;letter-spacing:.5px;color:${BLACK}">${header.tagline.join(`<b style="color:${RED};padding:0 9px">•</b>`)}</div>`;
  return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden">${backdrop(W, H, wide)}
    <div class="label" style="left:${left}px;top:${top}px;transform:rotate(-6deg) scale(${scale});transform-origin:0 0">
      ${line(header.lines[0], BLACK, 50, 1.3, 22, 30)}${line(header.lines[1], RED, 104, 1.22, 24, 0, 16)}${line(header.lines[2], BLACK, 56, 1.3, 22, 30)}${tagline}</div>
    ${header.packs.map((file, i) => `<img class="photo" src="still:${file}" style="left:${places[i][0]}px;top:${places[i][1]}px;height:${places[i][2]}px;transform:rotate(${places[i][3]}deg)">`).join('')}</div>`;
}
