import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const distDirectory = join(process.cwd(), 'dist');
const publicOrigin = new URL(process.env.PUBLIC_SITE_URL || 'https://www.silentledger.co.in');
const disallowedOrigins = [
  'http://localhost',
  'http://127.0.0.1',
  'https://localhost',
  'https://127.0.0.1',
];
const publicExtensions = new Set(['.html', '.xml', '.txt']);

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(path)));
    else if (publicExtensions.has(entry.name.slice(entry.name.lastIndexOf('.')))) files.push(path);
  }
  return files;
}

const violations = [];
for (const file of await collectFiles(distDirectory)) {
  const content = await readFile(file, 'utf8');
  for (const origin of disallowedOrigins) {
    if (content.includes(origin)) violations.push(`${file}: contains ${origin}`);
  }
  const metadataUrls = [
    content.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    content.match(/<meta property="og:url" content="([^"]+)"/)?.[1],
  ].filter(Boolean);
  for (const value of metadataUrls) {
    const url = new URL(value);
    if (url.hostname !== publicOrigin.hostname) {
      violations.push(`${file}: unexpected canonical metadata origin ${url.origin}`);
    }
  }
}

if (violations.length) {
  console.error('Public metadata validation failed:');
  for (const violation of violations) console.error(`- ${violation}`);
  process.exit(1);
}

console.log(`Public metadata validation passed for ${publicOrigin.origin}.`);
