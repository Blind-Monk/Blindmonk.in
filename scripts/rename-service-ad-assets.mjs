import { readFile, rename } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const sourceDirectory = resolve('services ads');
const renames = JSON.parse(
  await readFile(resolve('scripts/service-ad-renames.json'), 'utf8')
);

for (const [oldName, newName] of Object.entries(renames)) {
  const oldPath = join(sourceDirectory, oldName);
  const newPath = join(sourceDirectory, newName);
  await rename(oldPath, newPath);
}

console.log(`Renamed ${Object.keys(renames).length} service ad assets.`);
