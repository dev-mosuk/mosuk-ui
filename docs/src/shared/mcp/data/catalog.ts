import fs from 'node:fs';
import path from 'node:path';

import { catalogFallbackFromRoles } from '@/shared/mcp/data/component-roles';
import { resolveMosukUiPackageRoot } from '@/shared/mcp/lib/paths';

export const catalogKinds = [
  'components',
  'blocks',
  'hooks',
  'providers',
  'services',
] as const;

export type CatalogKind = (typeof catalogKinds)[number];

export type CatalogEntry = {
  kind: CatalogKind;
  slug: string;
  importPath: string;
  docsUrl: string;
  pageUrl: string;
};

const DOCS_ORIGIN = 'https://ui.mosuk.ru';

function packageRoot(): string | null {
  return resolveMosukUiPackageRoot();
}

function readExports(): string[] {
  try {
    const root = packageRoot();
    if (!root) {
      return [];
    }

    const file = path.join(root, 'package.json');
    const pkg = JSON.parse(fs.readFileSync(file, 'utf8')) as {
      exports?: Record<string, unknown>;
    };

    return Object.keys(pkg.exports ?? {});
  } catch {
    return [];
  }
}

function entryFromKindSlug(kind: CatalogKind, slug: string): CatalogEntry {
  return {
    kind,
    slug,
    importPath: `mosuk-ui/${kind}/${slug}`,
    docsUrl: `${DOCS_ORIGIN}/docs/${kind}/${slug}.md`,
    pageUrl: `${DOCS_ORIGIN}/${kind}/${slug}`,
  };
}

function catalogFromExports(): CatalogEntry[] {
  return readExports()
    .map((key) => {
      const match = key.match(
        /^\.\/(components|blocks|hooks|providers|services)\/([a-z0-9-]+)$/,
      );

      if (!match) {
        return null;
      }

      return entryFromKindSlug(match[1] as CatalogKind, match[2]);
    })
    .filter((entry): entry is CatalogEntry => entry !== null);
}

function catalogFromRolesFallback(): CatalogEntry[] {
  return catalogFallbackFromRoles().map(({ kind, slug }) =>
    entryFromKindSlug(kind, slug),
  );
}

function mergeCatalog(entries: CatalogEntry[]): CatalogEntry[] {
  const map = new Map<string, CatalogEntry>();

  for (const entry of entries) {
    map.set(`${entry.kind}/${entry.slug}`, entry);
  }

  return [...map.values()].sort((left, right) =>
    `${left.kind}/${left.slug}`.localeCompare(`${right.kind}/${right.slug}`),
  );
}

export const catalog: CatalogEntry[] = mergeCatalog([
  ...catalogFromExports(),
  ...catalogFromRolesFallback(),
]);

export function findCatalogEntry(
  kind: CatalogKind,
  slug: string,
): CatalogEntry | undefined {
  const needle = slug.toLowerCase();

  return catalog.find((entry) => entry.kind === kind && entry.slug === needle);
}

export function suggestSlugs(kind: CatalogKind, slug: string): string[] {
  const needle = slug.toLowerCase();

  return catalog
    .filter((entry) => entry.kind === kind)
    .map((entry) => entry.slug)
    .filter(
      (candidate) =>
        candidate.includes(needle) ||
        needle.includes(candidate) ||
        levenshteinLite(candidate, needle) <= 2,
    )
    .slice(0, 8);
}

function levenshteinLite(left: string, right: string): number {
  if (left === right) {
    return 0;
  }

  if (!left.length) {
    return right.length;
  }

  if (!right.length) {
    return left.length;
  }

  const row = Array.from({ length: right.length + 1 }, (_, index) => index);

  for (let i = 1; i <= left.length; i += 1) {
    let previous = i - 1;
    row[0] = i;

    for (let j = 1; j <= right.length; j += 1) {
      const current = row[j]!;
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, previous + cost);
      previous = current;
    }
  }

  return row[right.length]!;
}
