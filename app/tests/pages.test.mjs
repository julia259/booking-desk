import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import path from 'node:path';
import {runInNewContext} from 'node:vm';
import {fileURLToPath} from 'node:url';
import {createServer} from '../server/server.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const exists = file => access(file).then(() => true, () => false);

async function serviceWorkerAssets(scope) {
  const code = await readFile(path.join(root, 'sw.js'), 'utf8');
  return Array.from(runInNewContext(code + ';ASSETS', {self: {registration: {scope}, addEventListener() {}}, URL})); // copy: the array comes from another realm
}

test('service worker paths follow its scope, so the app also works under a GitHub Pages sub-path', async () => {
  const local = await serviceWorkerAssets('http://127.0.0.1:8810/');
  const pages = await serviceWorkerAssets('https://julia259.github.io/booking-desk/');
  assert.equal(pages.length, local.length);
  assert.ok(pages.every(item => item.startsWith('/booking-desk/')));
  assert.deepEqual(pages.map(item => item.slice('/booking-desk/'.length)), local.map(item => item.slice(1)));
  for (const item of local) {
    const file = item === '/' ? 'index.html' : item.slice(1);
    assert.ok(await exists(path.join(root, file)), file);
  }
});

test('page and manifest use relative URLs only', async () => {
  const html = await readFile(path.join(root, 'index.html'), 'utf8');
  const manifest = JSON.parse(await readFile(path.join(root, 'manifest.webmanifest'), 'utf8'));
  assert.doesNotMatch(html, /(?:src|href)="\/(?!\/)/);
  assert.doesNotMatch(html, /127\.0\.0\.1/);
  for (const icon of manifest.icons) assert.ok(!icon.src.startsWith('/') && await exists(path.join(root, icon.src)), icon.src);
});

test('every module imported by the page is served', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    const seen = new Set(), queue = ['/app/src/js/booking-entry.mjs', '/app/src/js/boot.js'];
    while (queue.length) {
      const route = queue.pop();
      if (seen.has(route)) continue;
      seen.add(route);
      const response = await fetch(base + route);
      assert.equal(response.status, 200, route);
      const text = await response.text();
      for (const match of text.matchAll(/\bfrom\s*['"](\.[^'"]+)['"]|\bimport\s*\(\s*['"](\.[^'"]+)['"]\s*\)/g)) queue.push(new URL(match[1] ?? match[2], 'http://x' + route).pathname);
    }
    assert.ok(seen.size > 5);
    assert.equal((await fetch(base + '/app/app.json')).status, 200);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
