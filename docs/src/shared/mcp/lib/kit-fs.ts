import fs from 'node:fs';
import path from 'node:path';

import { resolveMosukUiDocsDir, resolveMosukUiPackageRoot } from '@/shared/mcp/lib/paths';

export function readKitRootFile(name: string): string | null {
  const root = resolveMosukUiPackageRoot();
  if (!root) {
    return null;
  }

  const file = path.join(root, name);
  if (!fs.existsSync(file)) {
    return null;
  }

  return fs.readFileSync(file, 'utf8');
}

export function readKitDocsFile(name: string): string | null {
  const docs = resolveMosukUiDocsDir();
  if (!docs) {
    return null;
  }

  const file = path.join(docs, name);
  if (!fs.existsSync(file)) {
    return null;
  }

  return fs.readFileSync(file, 'utf8');
}
