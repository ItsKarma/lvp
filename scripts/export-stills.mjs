// Renders the pack icons and machine headers to PNG/JPG under public/assets. No server needed.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { packIcons, headers, headerMachines, iconSize, iconFile, headerFile } from '../public/assets/still-catalog.js';
import { iconSvg, headerSvg } from '../public/assets/still-art.js';

const root = fileURLToPath(new URL('../public', import.meta.url));
const only = process.argv[2];
const font = (await readFile(`${root}/assets/fonts/barlow-condensed-latin-900-italic.woff2`)).toString('base64');
const style = `<style>@font-face{font-family:Head;src:url(data:font/woff2;base64,${font});font-weight:900;font-style:italic}
  body{margin:0}svg{display:block}text{font:italic 900 100px Head}.kana{font:900 50px "Hiragino Sans","Noto Sans CJK JP","Noto Sans JP",sans-serif}</style>`;

const jobs = [
  ...packIcons.map((icon) => ({ id: icon.id, svg: iconSvg(icon), width: iconSize, height: iconSize, scale: 1, file: iconFile(icon), jpg: iconFile(icon, 'jpg') })),
  ...headers.flatMap((header) => headerMachines.map((machine) => ({
    id: `header-${header.id}`, svg: headerSvg(header, machine), width: machine.width, height: machine.height, scale: machine.scale, file: headerFile(header, machine),
  }))),
].filter((job) => !only || job.id === only);
if (!jobs.length) throw new Error(`Unknown still: ${only}`);

await mkdir(`${root}/assets/pack-icons`, { recursive: true });
await mkdir(`${root}/assets/headers`, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  for (const job of jobs) {
    const page = await browser.newPage({ viewport: { width: job.width, height: job.height }, deviceScaleFactor: job.scale });
    await page.setContent(style + job.svg);
    await page.evaluate(async () => {
      await document.fonts.load('italic 900 100px Head', 'AÉ?');
      for (const node of document.querySelectorAll('text[data-w]')) {
        node.style.fontSize = '100px';
        // Cap height of this font is 0.7em; fill the box without overflowing either way.
        const size = Math.min(node.dataset.w / node.getComputedTextLength() * 100, node.dataset.h / 0.7);
        node.style.fontSize = `${size}px`;
        node.setAttribute('y', Number(node.getAttribute('y')) + size * 0.35);
      }
    });
    const png = await page.screenshot({ omitBackground: true });
    await writeFile(root + job.file, await sharp(png).png({ compressionLevel: 9, palette: true, quality: 95 }).toBuffer());
    if (job.jpg) await sharp(png).flatten({ background: '#fff' }).jpeg({ quality: 90 }).toFile(root + job.jpg);
    await page.close();
    console.log(`Saved public${job.file}`);
  }
} finally {
  await browser.close();
}
