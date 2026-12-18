/**
 * For each kit docs route under src/app/{area}/{Feature}:
 * - ensure page.tsx reads readKitDemoFence(...)
 * - ensure Content/Main accept mainDemoCode / code
 *
 * Heuristic Main wiring only when Page*Main exists.
 * Run from ui.mosuk.ru/: node --import tsx scripts/wire-kit-demos.ts
 * (or ts-node/esm)
 */
import { promises as fs } from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const AREAS = [
  'components',
  'blocks',
  'hooks',
  'providers',
  'services',
  'layout',
] as const;

async function exists(p: string) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  if (!(await exists(dir))) return out;
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

function toKebab(name: string) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

async function main() {
  const root = process.cwd();
  const app = path.join(root, 'src/app');
  let wired = 0;

  for (const area of AREAS) {
    const areaDir = path.join(app, area);
    if (!(await exists(areaDir))) continue;
    for (const feature of await fs.readdir(areaDir)) {
      const routeDir = path.join(areaDir, feature);
      if (!(await (await fs.stat(routeDir)).isDirectory())) continue;

      const pagePath = path.join(routeDir, 'page.tsx');
      if (!(await exists(pagePath))) continue;

      const files = await walk(routeDir);
      const mainFile = files.find((f) => /Page\w+Main\.tsx$/.test(f));
      if (!mainFile) continue;

      let mainSrc = await fs.readFile(mainFile, 'utf8');
      // Ensure Main accepts code prop
      if (!/code:\s*string/.test(mainSrc) && !/props\.code/.test(mainSrc)) {
        // inject type + use props.code in Demo.Code if template code exists
        if (/Demo\.Code language='tsx' code=\{code\}/.test(mainSrc)) {
          mainSrc = mainSrc.replace(
            /export default function (\w+)\(/,
            `type $1Props = { code: string };\n\nexport default function $1(props: $1Props) {\n  void 0; // props bridge\n  // keep old signature start\n`,
          );
          // simpler approach below
        }
      }

      // Prefer rewriting Demo.Code to props.code when Main has local const code
      if (
        /const code\s*=/.test(mainSrc) &&
        /Demo\.Code language='tsx' code=\{code\}/.test(mainSrc)
      ) {
        if (!/type \w+Props = \{[\s\S]*code: string/.test(mainSrc)) {
          mainSrc = mainSrc.replace(
            /export default function (\w+)\(\)\s*\{/,
            `type $1Props = {\n  code: string;\n};\n\nexport default function $1(props: $1Props) {`,
          );
        }
        mainSrc = mainSrc.replace(
          /Demo\.Code language='tsx' code=\{code\}/g,
          `Demo.Code language='tsx' code={props.code}`,
        );
        // remove local const code = `...`;
        mainSrc = mainSrc.replace(
          /const code\s*=\s*`[\s\S]*?`;\s*/m,
          '',
        );
        await fs.writeFile(mainFile, mainSrc, 'utf8');
      } else if (
        /code=\{props\.code\}/.test(mainSrc) ||
        /code=\{props\.code\}/.test(mainSrc)
      ) {
        // already wired
      } else if (/Demo\.Code language='tsx' code=\{props\.code\}/.test(mainSrc)) {
        // ok
      }

      // Content bridge
      const contentFile = files.find((f) => /content\/Page\w+Content\.tsx$/.test(f));
      if (contentFile) {
        let content = await fs.readFile(contentFile, 'utf8');
        const mainImport = content.match(
          /import (\w+) from '@\/app\/[^']+\/design\/Page\w+Main'/,
        );
        const mainName = mainImport?.[1];
        if (mainName && !/mainDemoCode/.test(content)) {
          content = content.replace(
            /export default function (\w+)\(\)\s*\{/,
            `type $1Props = {\n  mainDemoCode: string;\n};\n\nexport default function $1(props: $1Props) {`,
          );
          content = content.replace(
            new RegExp(`<${mainName}\\s*/>`),
            `<${mainName} code={props.mainDemoCode} />`,
          );
          await fs.writeFile(contentFile, content, 'utf8');
        } else if (mainName && /mainDemoCode/.test(content)) {
          // ensure Main gets code=
          if (!new RegExp(`<${mainName}[^>]*code=`).test(content)) {
            content = content.replace(
              new RegExp(`<${mainName}\\s*/>`),
              `<${mainName} code={props.mainDemoCode} />`,
            );
            await fs.writeFile(contentFile, content, 'utf8');
          }
        }
      }

      const clientFile = path.join(routeDir, 'page.client.tsx');
      if (await exists(clientFile)) {
        let client = await fs.readFile(clientFile, 'utf8');
        if (!/mainDemoCode/.test(client)) {
          client = client.replace(
            /export default function (\w+)\(\)\s*\{/,
            `type $1Props = {\n  mainDemoCode: string;\n};\n\nexport default function $1(props: $1Props) {`,
          );
          client = client.replace(
            /<(\w+Content)\s*\/>/,
            `<$1 mainDemoCode={props.mainDemoCode} />`,
          );
          await fs.writeFile(clientFile, client, 'utf8');
        }
      }

      let page = await fs.readFile(pagePath, 'utf8');
      const fenceRel = `${area}/${feature}/demo/main.md`;
      if (!/readKitDemoFence/.test(page)) {
        if (!page.includes(`from '@/shared/app/utilities/kit-demo/readKitDemoFence'`)) {
          page =
            `import { readKitDemoFence } from '@/shared/app/utilities/kit-demo/readKitDemoFence';\n` +
            page;
        }
        // PageXClient or default export component
        if (/return <(\w+)\s*\/>;/.test(page)) {
          page = page.replace(
            /export default function (\w+)\(\)\s*\{[\s\S]*?return <(\w+)\s*\/>;\s*\}/,
            `export default function $1() {\n  const mainDemoCode = readKitDemoFence('${fenceRel}');\n\n  return <$2 mainDemoCode={mainDemoCode} />;\n}`,
          );
        }
        await fs.writeFile(pagePath, page, 'utf8');
        wired++;
      } else {
        // update fence path if still kebab/.partials
        page = page.replace(
          /readKitDemoFence\(\s*['"][^'"]+['"]\s*\)/,
          `readKitDemoFence('${fenceRel}')`,
        );
        // also multi-line
        page = page.replace(
          /readKitDemoFence\(\s*\n\s*['"][^'"]+['"]\s*,?\s*\n\s*\)/,
          `readKitDemoFence('${fenceRel}')`,
        );
        await fs.writeFile(pagePath, page, 'utf8');
      }
    }
  }

  console.log('wired pages', wired);
}

const thisFile = fileURLToPath(import.meta.url);
const invoked = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invoked === thisFile) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
