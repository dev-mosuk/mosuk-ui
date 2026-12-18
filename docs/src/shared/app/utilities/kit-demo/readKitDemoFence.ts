import fs from 'fs';
import path from 'path';

/**
 * Reads the first ```tsx fence from a kit demo markdown file
 * (packages/react/src/…). Server Components only.
 */
export function readKitDemoFence(srcRelativePath: string): string {
  const filePath = path.join(
    process.cwd(),
    '..',
    'packages',
    'react',
    'src',
    srcRelativePath,
  );
  const text = fs.readFileSync(filePath, 'utf8');
  const match = text.match(/```tsx\r?\n([\s\S]*?)```/);

  if (!match?.[1]) {
    throw new Error(`No tsx fence in kit demo: ${srcRelativePath}`);
  }

  return match[1].replace(/\n$/, '');
}
