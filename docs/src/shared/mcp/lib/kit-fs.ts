import fs from 'node:fs';
import path from 'node:path';

import {
  resolveMosukUiDocsDir,
  resolveMosukUiMcpPackageRoot,
  resolveMosukUiPackageRoot,
} from '@/shared/mcp/lib/paths';

export function readKitRootFile(name: string): string | null {
  const roots = [
    resolveMosukUiMcpPackageRoot(),
    resolveMosukUiPackageRoot(),
  ].filter((root): root is string => Boolean(root));

  for (const root of roots) {
    const file = path.join(root, name);
    if (fs.existsSync(file)) {
      return fs.readFileSync(file, 'utf8');
    }
  }

  return null;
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
