import { access, copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_ROUTES = [
  'campaign',
  'collections',
  'collections/monolith',
  'collections/lumen',
  'collections/strata',
  'product/monolith-one',
  'product/monolith-two',
  'product/monolith-three',
  'product/lumen-one',
  'product/lumen-two',
  'product/lumen-three',
  'product/strata-one',
  'product/strata-two',
  'product/strata-three',
  'about',
  'journal',
  'wishlist',
  'checkout',
];

export async function createStaticRouteEntries({
  distDir = resolve(process.cwd(), 'dist'),
  routes = DEFAULT_ROUTES,
} = {}) {
  const outputRoot = resolve(distDir);
  const rootEntry = resolve(outputRoot, 'index.html');
  await access(rootEntry);

  const created = [];
  for (const route of routes) {
    const normalized = route.replace(/^\/+|\/+$/g, '');
    const segments = normalized.split('/');

    if (
      !normalized ||
      route.includes('\\') ||
      segments.some((segment) => !segment || segment === '.' || segment === '..')
    ) {
      throw new Error(`Invalid static route entrypoint: ${route}`);
    }

    const routeDirectory = resolve(outputRoot, normalized);
    const destination = resolve(routeDirectory, 'index.html');

    if (!destination.startsWith(`${outputRoot}${sep}`)) {
      throw new Error(`Static route escapes the build directory: ${route}`);
    }

    await mkdir(dirname(destination), { recursive: true });
    await copyFile(rootEntry, destination);
    created.push(normalized);
  }

  return created;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const created = await createStaticRouteEntries();
  process.stdout.write(`Created static route entrypoints: ${created.join(', ')}\\n`);
}
