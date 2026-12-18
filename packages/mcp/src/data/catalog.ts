import fs from 'node:fs';
import path from 'node:path';

import { kebabToPascal, resolvePackageRoot } from '@/lib/paths';

export const catalogKinds = [
  'components',
  'blocks',
  'hooks',
  'providers',
  'services',
  'layout',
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

function readExportKeys(): string[] {
  try {
    const root = resolvePackageRoot();
    const catalogFile = path.join(root, 'catalog.json');
    if (!fs.existsSync(catalogFile)) {
      return [];
    }

    const payload = JSON.parse(fs.readFileSync(catalogFile, 'utf8')) as {
      exports?: string[];
    };

    return Array.isArray(payload.exports) ? payload.exports : [];
  } catch {
    return [];
  }
}

function entryFromKindSlug(kind: CatalogKind, slug: string): CatalogEntry {
  const feature = kebabToPascal(slug);
  return {
    kind,
    slug,
    importPath: `@mosuk/ui/${kind}/${feature}`,
    docsUrl: `${DOCS_ORIGIN}/docs/${kind}/${slug}.md`,
    pageUrl: `${DOCS_ORIGIN}/${kind}/${feature}`,
  };
}

function catalogFromExports(): CatalogEntry[] {
  return readExportKeys()
    .map((key) => {
      const match = key.match(
        /^\.\/(components|blocks|hooks|providers|services|layout)\/([a-z0-9-]+)$/,
      );

      if (!match) {
        return null;
      }

      return entryFromKindSlug(match[1] as CatalogKind, match[2]);
    })
    .filter((entry): entry is CatalogEntry => entry !== null);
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

export const catalog: CatalogEntry[] = mergeCatalog(catalogFromExports());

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
