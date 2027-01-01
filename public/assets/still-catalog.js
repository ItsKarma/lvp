// Still images for the machines: product icons and the header strip above the product grid.
// Artwork is original SVG, drawn by still-art.js and rendered by `npm run export:stills`.

export const iconSize = 1000;

export const packIcons = [
  { id: 'mystery-pack', title: 'Mystery Pack', note: 'The everyday mystery pack', art: 'packs', look: 'violet', count: 1, lines: ['MYSTERY', 'PACK'] },
  { id: 'mystery-2-pack', title: 'Mystery 2-Pack', note: 'Bundle of two', art: 'packs', look: 'violet', count: 2, lines: ['MYSTERY', 'PACK'] },
  { id: 'mystery-3-pack', title: 'Mystery 3-Pack', note: 'Bundle of three', art: 'packs', look: 'violet', count: 3, lines: ['MYSTERY', 'PACK'] },
  { id: 'mystery-5-pack', title: 'Mystery 5-Pack', note: 'Bundle of five', art: 'packs', look: 'violet', count: 5, lines: ['MYSTERY', 'PACK'] },
  { id: 'mystery-japanese-pack', title: 'Mystery Japanese Pack', note: 'One Japanese-language pack', art: 'packs', look: 'japan', count: 1, lines: ['JAPANESE', 'MYSTERY PACK'] },
  { id: 'mystery-japanese-3-pack', title: 'Mystery Japanese 3-Pack', note: 'Bundle of three Japanese packs', art: 'packs', look: 'japan', count: 3, lines: ['JAPANESE', 'MYSTERY PACK'] },
  { id: 'mystery-premium-pack', title: 'Premium Mystery Pack', note: 'A higher-priced tier', art: 'packs', look: 'gold', count: 1, lines: ['PREMIUM', 'MYSTERY PACK'] },
  { id: 'mystery-throwback-pack', title: 'Throwback Mystery Pack', note: 'Older or out-of-print sets', art: 'packs', look: 'retro', count: 1, lines: ['THROWBACK', 'MYSTERY PACK'] },
  { id: 'mystery-mixed-pack', title: 'Mixed TCG Mystery Pack', note: 'Any game: Pokémon, Magic, One Piece', art: 'packs', look: 'mix', count: 1, lines: ['ANY TCG', 'MYSTERY PACK'] },
  { id: 'mystery-box', title: 'Mystery Box', note: 'Bigger boxed bundle', art: 'box', look: 'violet', lines: ['MYSTERY', 'BOX'] },
  { id: 'mystery-single', title: 'Mystery Single', note: 'One loose card in a toploader', art: 'single', look: 'violet', lines: ['MYSTERY', 'SINGLE'] },
  { id: 'mystery-graded-card', title: 'Mystery Graded Card', note: 'One slabbed card', art: 'slab', look: 'gold', lines: ['GRADED', 'MYSTERY CARD'] },
  { id: 'penny-sleeves', title: 'Penny Sleeves', note: '100-count card sleeves', art: 'sleeves', look: 'blue', lines: ['CARD SLEEVES', '100 COUNT'] },
  { id: 'toploaders', title: 'Toploaders', note: 'Rigid card holders', art: 'toploaders', look: 'blue', lines: ['TOPLOADERS', 'PROTECT YOUR PULLS'] },
  { id: 'coming-soon', title: 'Coming Soon', note: 'Placeholder for a new release', art: 'packs', look: 'ghost', count: 1, lines: ['COMING', 'SOON'] },
  { id: 'restocking-soon', title: 'Restocking Soon', note: 'Placeholder for an empty slot', art: 'packs', look: 'ghostRed', count: 1, lines: ['RESTOCKING', 'SOON'] },
];

// Ratios come from the header images already on the machines. Keep them exact.
export const headerMachines = [
  { id: 'vtm', title: 'VTM', width: 1942, height: 809, scale: 1 },
  { id: 'buzzbot', title: 'BuzzBot', width: 1024, height: 734, scale: 2 },
];

export const headers = [
  { id: 'classic', title: 'Classic Red', note: 'The current header, redrawn', look: 'classic', lines: ['BUY', 'POKÉMON', 'CARDS HERE!'], tagline: ['AUTHENTIC', 'SEALED', 'READY TO RIP'], packs: ['blue', 'red', 'green'] },
  { id: 'electric', title: 'Electric Blue', note: 'Pairs with the Electric Blue screen ad', look: 'electric', lines: ['BUY', 'POKÉMON', 'CARDS HERE!'], tagline: ['AUTHENTIC', 'SEALED', 'READY TO RIP'], packs: ['red', 'gold', 'green'] },
  { id: 'gold', title: 'Black & Gold', note: 'Pairs with Golden Hour', look: 'gold', lines: ['BUY', 'POKÉMON', 'CARDS HERE!'], tagline: ['AUTHENTIC', 'SEALED', 'READY TO RIP'], packs: ['blue', 'gold', 'red'] },
  { id: 'mystery', title: 'Mystery Packs', note: 'For a machine stocked with mystery packs', look: 'mystery', lines: ['TRY A', 'MYSTERY', 'PACK TODAY!'], tagline: ['PICK ONE', 'RIP IT', 'SEE WHAT’S INSIDE'], packs: ['violet', 'violet', 'violet'], mystery: true },
  { id: 'japanese', title: 'Japanese Packs', note: 'For a machine with Japanese packs', look: 'japan', lines: ['NOW WITH', 'JAPANESE', 'PACKS HERE!'], tagline: ['IMPORTED', 'SEALED', 'READY TO RIP'], packs: ['japan', 'japan', 'japan'] },
];

export const iconFile = (icon, type = 'png') => `/assets/pack-icons/${icon.id}.${type}`;
export const headerFile = (header, machine) => `/assets/headers/header-${header.id}-${machine.id}.png`;
