// Renders the pack icons and machine headers to PNG/JPG under public/assets. No server needed.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { packIcons, headers, headerMachines, iconWidth, iconHeight, iconScale, iconFile, headerFile } from '../public/assets/still-catalog.js';
import { iconHtml, headerHtml, stillCss } from '../public/assets/still-art.js';

const root = fileURLToPath(new URL('../public', import.meta.url));
const only = process.argv[2];
const dataUri = async (path, type) => `data:${type};base64,${(await readFile(`${root}/${path}`)).toString('base64')}`;
const face = async (name, file) => `@font-face{font-family:${name};src:url(${await dataUri(`assets/fonts/${file}`, 'font/woff2')})}`;
const style = `<style>${await face('Anton', 'anton-latin.woff2')}${await face('Dela', 'dela-gothic-one-mystery.woff2')}${stillCss}</style>`;

const jobs = [
  ...packIcons.map((icon) => ({ id: icon.id, html: iconHtml(icon), width: iconWidth, height: iconHeight, scale: iconScale, file: iconFile(icon), jpg: iconFile(icon, 'jpg') })),
  ...headers.flatMap((header) => headerMachines.map((machine) => ({
    id: `header-${header.id}`, html: headerHtml(header, machine), width: machine.width, height: machine.height, scale: machine.scale, file: headerFile(header, machine),
  }))),
].filter((job) => !only || job.id === only);
if (!jobs.length) throw new Error(`Unknown still: ${only}`);

await mkdir(`${root}/assets/pack-icons`, { recursive: true });
await mkdir(`${root}/assets/headers`, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  for (const job of jobs) {
    let html = job.html;
    for (const [match, file] of [...html.matchAll(/still:([^"]+)/g)]) html = html.replace(match, await dataUri(file, 'image/jpeg'));
    const page = await browser.newPage({ viewport: { width: job.width, height: job.height }, deviceScaleFactor: job.scale });
    await page.setContent(style + html);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.decode()));
    });
    const png = await page.screenshot({ omitBackground: true });
    await writeFile(root + job.file, await sharp(png).png({ compressionLevel: 9 }).toBuffer());
    if (job.jpg) await sharp(png).flatten({ background: '#fff' }).jpeg({ quality: 90 }).toFile(root + job.jpg);
    await page.close();
    console.log(`Saved public${job.file}`);
  }
} finally {
  await browser.close();
}
