/**
 * Post-build smoke: dist package.json metadata and MCP entry file.
 * CI runs `npm run build` before `npm test`; local runs should build first.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_URL_FRAGMENT = 'github.com/dev-mosuk/mosuk-ui';

function assertDistPackage(distRelative, extraFiles = []) {
  const distRoot = join(repoRoot, distRelative);
  const pkgPath = join(distRoot, 'package.json');

  if (!existsSync(pkgPath)) {
    throw new Error(`Missing ${pkgPath} — run \`npm run build\` first`);
  }

  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  if (typeof pkg.name !== 'string' || !pkg.name) {
    throw new Error(`${pkgPath}: missing name`);
  }
  if (typeof pkg.version !== 'string' || !pkg.version) {
    throw new Error(`${pkgPath}: missing version`);
  }

  const repoUrl =
    typeof pkg.repository === 'string'
      ? pkg.repository
      : pkg.repository?.url ?? '';
  if (!String(repoUrl).includes(REPO_URL_FRAGMENT)) {
    throw new Error(
      `${pkgPath}: repository.url must contain ${REPO_URL_FRAGMENT}, got ${JSON.stringify(repoUrl)}`,
    );
  }

  for (const file of extraFiles) {
    const filePath = join(distRoot, file);
    if (!existsSync(filePath)) {
      throw new Error(`Missing ${filePath}`);
    }
  }

  console.log(`ok: ${distRelative}/package.json (${pkg.name}@${pkg.version})`);
}

assertDistPackage('packages/ui/dist');
assertDistPackage('packages/ui-mcp/dist', ['mosuk-ui-mcp.js']);
console.log('smoke-publish: passed');