import { mkdir, writeFile } from 'node:fs/promises';

await mkdir('assets/fonts', { recursive: true });
const fonts = [
  ['DM+Sans:wght@400', 'dm-sans', 'dmsans'],
  ['DM+Sans:wght@500', 'dm-sans-medium', 'dmsans'],
  ['DM+Sans:wght@600', 'dm-sans-semibold', 'dmsans'],
  ['Cormorant+Garamond:wght@400', 'cormorant', 'cormorantgaramond'],
  ['Cormorant+Garamond:ital,wght@1,400', 'cormorant-italic', 'cormorantgaramond'],
  ['UnifrakturMaguntia', 'unifraktur', 'unifrakturmaguntia']
];
for (const [family, name, directory] of fonts) {
  const response = await fetch(`https://fonts.googleapis.com/css2?family=${family}&display=swap`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' }
  });
  if (!response.ok) throw new Error(`Font CSS: ${response.status}`);
  const css = await response.text();
  const url = [...css.matchAll(/url\((https:[^)]+)\)/g)].at(-1)?.[1];
  if (!url) throw new Error(`Missing font ${name}`);
  const font = await fetch(url);
  if (!font.ok) throw new Error(`Font download: ${font.status}`);
  const buffer = Buffer.from(await font.arrayBuffer());
  if (buffer.subarray(0, 4).toString() !== 'wOF2') throw new Error(`Unexpected font format for ${name}`);
  await writeFile(`assets/fonts/${name}.woff2`, buffer);
  const licence = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${directory}/OFL.txt`);
  if (!licence.ok) throw new Error(`Font licence: ${licence.status}`);
  await writeFile(`assets/fonts/${directory}-OFL.txt`, (await licence.text()).replace(/[ \t]+$/gm, ''));
  console.log(`Saved ${name} and licence`);
}
