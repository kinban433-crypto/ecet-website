/**
 * Next.js 16 on Windows writes RSC segment payloads as nested directories
 * (e.g. out/contact/__next.contact/__PAGE__.txt) while the client router
 * requests flat, dot-separated filenames
 * (e.g. /contact/__next.contact.__PAGE__.txt), which 404s on static hosts.
 *
 * This post-build step copies each segment payload to the filename the router
 * requests so prefetching and client navigation work on a static host.
 * See vercel/next.js#85374 and #92339.
 */
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve(process.cwd(), 'out');
let copied = 0;

if (!fs.existsSync(outDir)) {
  console.log('[rsc-alias] no out/ directory, skipping');
  process.exit(0);
}

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(directory, entry.name);

    if (entry.name.startsWith('__next.')) {
      for (const file of fs.readdirSync(fullPath)) {
        const source = path.join(fullPath, file);
        if (!fs.statSync(source).isFile()) continue;
        const target = path.join(directory, `${entry.name}.${file}`);
        if (!fs.existsSync(target)) {
          fs.copyFileSync(source, target);
          copied += 1;
        }
      }
    }

    walk(fullPath);
  }
}

walk(outDir);
console.log(`[rsc-alias] created ${copied} flat RSC segment file(s)`);
