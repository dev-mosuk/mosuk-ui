import fs from 'node:fs';

import type { CatalogKind } from '@/shared/mcp/data/catalog';
import { findComponentRole } from '@/shared/mcp/data/component-roles';
import { getGuideOverride } from '@/shared/mcp/data/component-guide-overrides';
import { componentGuidePath } from '@/shared/mcp/utilities/component-guide/paths';

export function readComponentGuide(
  kind: CatalogKind,
  slug: string,
): string | null {
  const file = componentGuidePath(kind, slug);

  if (!fs.existsSync(file)) {
    return null;
  }

  return fs.readFileSync(file, 'utf8');
}

export function componentGuideMeta(kind: CatalogKind, slug: string) {
  const roleEntry = findComponentRole(kind, slug);
  const override = getGuideOverride(kind, slug);

  return {
    role: roleEntry?.role ?? null,
    compositionTier: roleEntry?.compositionTier ?? null,
    related: roleEntry?.related ?? [],
    hasOverride: Boolean(override),
  };
}