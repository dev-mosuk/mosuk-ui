import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const moduleDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Published package root (`dist/` when installed as mosuk-ui).
 * src/mcp/lib → ../../.. = src; dist/mcp/lib → ../../.. = dist.
 */
export function resolvePackageRoot(): string {
  return path.resolve(moduleDir, '..', '..');
}

export function resolveDocsDir(): string {
  return path.join(resolvePackageRoot(), 'docs');
}

export function resolveGuidesDir(): string {
  return path.join(resolvePackageRoot(), 'guides');
}

export function resolveAgentDir(): string {
  return path.join(resolvePackageRoot(), 'agent');
}

export function resolveThemeCssPath(): string {
  return path.join(
    resolvePackageRoot(),
    'styles',
    'theme',
    'tailwindcss',
    'style.css',
  );
}

export function kebabToPascal(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

export function resolveFeatureDir(
  kind: string,
  slug: string,
): string | null {
  const root = resolvePackageRoot();
  const candidates = [
    path.join(root, kind, kebabToPascal(slug)),
    path.join(root, kind, slug),
  ];

  for (const candidate of candidates) {
    if (
      fs.existsSync(/* turbopackIgnore: true */ candidate) &&
      fs.statSync(/* turbopackIgnore: true */ candidate).isDirectory()
    ) {
      return candidate;
    }
  }

  return null;
}

export function resolveAgentFeatureDir(
  kind: string,
  slug: string,
): string | null {
  const dir = path.join(resolveAgentDir(), kind, slug.toLowerCase());
  return fs.existsSync(/* turbopackIgnore: true */ dir) ? dir : null;
}
