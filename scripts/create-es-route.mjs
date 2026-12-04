import { mkdir, readFile, writeFile } from 'node:fs/promises';

const html = await readFile('dist/index.html', 'utf8');
await mkdir('dist/es', { recursive: true });
await writeFile('dist/es/index.html', html.replace('<html lang="en">', '<html lang="es">'));
