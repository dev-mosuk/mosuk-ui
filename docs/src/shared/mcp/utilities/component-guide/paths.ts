import fs from 'node:fs';
import path from 'node:path';

import type { CatalogKind } from '@/shared/mcp/data/catalog';
import { componentGuidesRoot } from '@/shared/mcp/lib/paths';

export function componentGuidePath(kind: CatalogKind, slug: string): string {
  return path.join(componentGuidesRoot(), kind, `${slug.toLowerCase()}.md`);
}

export function hasComponentGuide(kind: CatalogKind, slug: string): boolean {
  return fs.existsSync(componentGuidePath(kind, slug));
}

export function listComponentGuideSlugs(): Array<{
  kind: CatalogKind;
  slug: string;
}> {
  const root = componentGuidesRoot();

  if (!fs.existsSync(root)) {
    return [];
  }

  const kinds = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const items: Array<{ kind: CatalogKind; slug: string }> = [];

  for (const kind of kinds) {
    const dir = path.join(root, kind);
    const files = fs.readdirSync(dir).filter((name) => name.endsWith('.md'));

    for (const file of files) {
      items.push({
        kind: kind as CatalogKind,
        slug: file.slice(0, -3),
      });
    }
  }

  return items.sort((left, right) =>
    `${left.kind}/${left.slug}`.localeCompare(`${right.kind}/${right.slug}`),
  );
}
