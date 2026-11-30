import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createStaticRouteEntries } from '../scripts/create-static-route-entries.mjs';

test('build output gets an index entrypoint for the campaign client route', async () => {
  const distDir = await mkdtemp(join(tmpdir(), 'solun-static-routes-'));
  const html = '<!doctype html><html><body><div id="root"></div></body></html>';

  try {
    await writeFile(join(distDir, 'index.html'), html, 'utf8');
    const created = await createStaticRouteEntries({ distDir, routes: ['campaign'] });
    const routeHtml = await readFile(join(distDir, 'campaign', 'index.html'), 'utf8');

    assert.deepEqual(created, ['campaign']);
    assert.equal(routeHtml, html);
  } finally {
    await rm(distDir, { recursive: true, force: true });
  }
});
