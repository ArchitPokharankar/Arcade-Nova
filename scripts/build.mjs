import { cp, rm, mkdir, readFile, access } from 'node:fs/promises';
import { games, featured } from '../site/games.js';

// Validate all referenced game artwork before producing the static website.
for (const art of [...games, ...featured]) await access(`site/art/${art.art}.svg`);
const html = await readFile('site/index.html', 'utf8');
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (!match[1].includes(':')) await access(`site/${match[1]}`);
}
await access('site/games.js');
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('site', 'dist', { recursive: true });
console.log('Build successful: static production website created in dist/.');
