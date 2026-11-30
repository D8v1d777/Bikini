import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const manifestUrl = new URL('../src/data/campaign-assets.json', import.meta.url);
const pendingPrefix = '/images/campaign/solun/';

async function loadAssets() {
  const raw = await readFile(manifestUrl, 'utf8');
  return JSON.parse(raw);
}

test('campaign archive reserves nine named editorial image slots', async () => {
  const assets = await loadAssets();
  assert.equal(assets.length, 9);
  assert.equal(new Set(assets.map((asset) => asset.key)).size, assets.length);
});

test('reserved images use stable WebP destinations and no missing image source', async () => {
  const assets = await loadAssets();

  for (const asset of assets) {
    assert.match(asset.path, /^\/images\/campaign\/solun\/[a-z0-9-]+\.webp$/);
    assert.equal(asset.imageSrc, null);
    assert.equal(asset.status, 'reserved');
  }

  assert.equal(new Set(assets.map((asset) => asset.path)).size, assets.length);
});

test('each image slot has descriptive metadata and a valid aspect ratio', async () => {
  const assets = await loadAssets();

  for (const asset of assets) {
    assert.ok(asset.label.trim().length >= 3, `Missing label for ${asset.key}`);
    assert.ok(asset.alt.trim().length >= 12, `Missing alt text for ${asset.key}`);
    assert.match(asset.collection, /^(campaign|monolith|lumen|strata|atelier)$/);
    assert.match(asset.aspectRatio, /^\d+\s*\/\s*\d+$/);
    const [width, height] = asset.aspectRatio.split('/').map(Number);
    assert.ok(width > 0 && height > 0, `Invalid aspect ratio for ${asset.key}`);
  }
});
