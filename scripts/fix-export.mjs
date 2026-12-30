// Works around a Next.js 16 bug that only shows when the build runs on Windows.
// The export writes link-prefetch data to   out/hr/__next.$d$lang/__PAGE__.txt
// while the browser asks for                out/hr/__next.$d$lang.__PAGE__.txt
// so every prefetch ends in a 404. On macOS and Linux the names are already
// right and there is nothing to move.
import { readdir, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';

const out = join(import.meta.dirname, '..', 'out');
let moved = 0;

async function flatten(from, to, prefix) {
  for (const entry of await readdir(from, { withFileTypes: true })) {
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) {
      await flatten(join(from, entry.name), to, name);
    } else {
      await rename(join(from, entry.name), join(to, name));
      moved += 1;
    }
  }
}

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '_next') continue;

    const path = join(dir, entry.name);
    if (entry.name.startsWith('__next.')) {
      await flatten(path, dir, entry.name);
      await rm(path, { recursive: true });
    } else {
      await walk(path);
    }
  }
}

await walk(out);
if (moved > 0) console.log(`Renamed ${moved} prefetch files`);
