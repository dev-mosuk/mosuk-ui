import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';
import { afterEach, describe, expect, it, vi } from 'vitest';

const FIXTURE_ROOT = path.resolve(
  import.meta.dirname,
  '../../../../fixtures/kit-demo',
);

describe('readKitDemoFence', () => {
  const previousCwd = process.cwd();
  let tempRoot: string | undefined;

  afterEach(() => {
    process.chdir(previousCwd);
    if (tempRoot && fs.existsSync(tempRoot)) {
      fs.rmSync(tempRoot, { recursive: true, force: true });
    }
    tempRoot = undefined;
    vi.restoreAllMocks();
  });

  function chdirDocsWorkspaceWithFixture() {
    tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'mosuk-docs-kit-demo-'));
    const docsDir = path.join(tempRoot, 'docs');
    const uiSrc = path.join(tempRoot, 'packages', 'ui', 'src');
    fs.mkdirSync(docsDir, { recursive: true });
    fs.cpSync(FIXTURE_ROOT, path.join(uiSrc), { recursive: true });
    process.chdir(docsDir);
  }

  it('читает первый tsx fence из monorepo kit demo', () => {
    chdirDocsWorkspaceWithFixture();

    const fence = readKitDemoFence('components/Button/demo/main.md');

    expect(fence).toContain('export default function Demo');
    expect(fence).toContain('<button>Save</button>');
  });

  it('бросает ошибку если в demo нет tsx fence', () => {
    chdirDocsWorkspaceWithFixture();

    expect(() => readKitDemoFence('components/Button/demo/empty.md')).toThrow(
      /No tsx fence in kit demo/,
    );
  });

  it('бросает ошибку на невалидный путь', () => {
    chdirDocsWorkspaceWithFixture();

    expect(() => readKitDemoFence('not-a-demo-path.md')).toThrow(
      /Invalid kit demo path/,
    );
  });
});
