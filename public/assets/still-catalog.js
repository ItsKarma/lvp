// Still images for the machines: product icons and the header strip above the product grid.
// still-art.js lays them out as HTML; `npm run export:stills` renders the files.

// Same shape as the booster photos in public/, which are cropped right to the pack.
export const iconWidth = 525;
export const iconHeight = 1000;
// Rendered at double size so they stay sharp on the machine.
export const iconScale = 2;

export const packIcons = [
  { id: 'mystery-pack', title: 'Mystery Pack', note: 'One pack', count: 1, lines: ['MYSTERY', 'PACK'] },
  { id: 'mystery-3-pack', title: 'Mystery 3-Pack', note: 'Bundle of three', count: 3, lines: ['MYSTERY', '3-PACK'] },
  { id: 'mystery-english-pack', title: 'English Mystery Pack', note: 'One English pack', count: 1, language: 'english', lines: ['ENGLISH', 'MYSTERY PACK'] },
  { id: 'mystery-english-3-pack', title: 'English Mystery 3-Pack', note: 'Bundle of three English packs', count: 3, language: 'english', lines: ['ENGLISH', 'MYSTERY 3-PACK'] },
  { id: 'mystery-japanese-pack', title: 'Japanese Mystery Pack', note: 'One Japanese pack', count: 1, language: 'japanese', lines: ['JAPANESE', 'MYSTERY PACK'] },
  { id: 'mystery-japanese-3-pack', title: 'Japanese Mystery 3-Pack', note: 'Bundle of three Japanese packs', count: 3, language: 'japanese', lines: ['JAPANESE', 'MYSTERY 3-PACK'] },
  { id: 'mystery-graded-slab', title: 'Graded Mystery Slab', note: 'One graded card in a hard case', slab: true, lines: ['MYSTERY', 'GRADED SLAB'] },
];

// Ratios come from the header images already on the machines. Keep them exact.
export const headerMachines = [
  { id: 'vtm', title: 'VTM', width: 1942, height: 809, scale: 1 },
  { id: 'buzzbot', title: 'BuzzBot', width: 1024, height: 734, scale: 2 },
];

// Packs are photos in public/, listed left, right, then front.
export const headers = [
  {
    id: 'classic', title: 'Classic Red', note: 'Delta Reign, 30th Celebration and Prismatic Evolutions',
    lines: ['BUY', 'POKÉMON', 'CARDS HERE!'],
    tagline: ['AUTHENTIC', 'SEALED', 'READY TO RIP'],
    packs: ['booster_delta_reign.jpg', 'booster_prismatic_evolutions.jpg', 'booster_30th celebration.jpg'],
  },
];

export const iconFile = (icon, type = 'png') => `/assets/pack-icons/${icon.id}.${type}`;
export const headerFile = (header, machine) => `/assets/headers/header-${header.id}-${machine.id}.png`;
