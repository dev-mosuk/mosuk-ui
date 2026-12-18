#!/usr/bin/env node
/**
 * One-off migration script for platform canonical naming.
 * Run from packages/react: node scripts/migrate-platform-canonical.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, '../src');

function write(rel, content) {
  const full = path.join(SRC, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function rm(rel) {
  const full = path.join(SRC, rel);
  if (fs.existsSync(full)) {
    fs.rmSync(full, { recursive: true, force: true });
  }
}

// --- Services: Toasts ---
write(
  'services/Toasts/enums/Toasts.enums.ts',
  fs.readFileSync(path.join(SRC, 'services/Toasts/service.enums.ts'), 'utf8').replace(
    "from '@/services/Toasts/service.enums'",
    "from '@/services/Toasts/enums/Toasts.enums'",
  ),
);

const toastsServiceTs = fs.readFileSync(path.join(SRC, 'services/Toasts/service.ts'), 'utf8');
const toastsIface = fs.readFileSync(path.join(SRC, 'services/Toasts/service.interface.ts'), 'utf8');

write(
  'services/Toasts/Toasts.service.ts',
  toastsIface
    .replace(
      "} from '@/services/Toasts/service.enums';",
      "} from '@/services/Toasts/enums/Toasts.enums';",
    )
    .replace('import { ReactNode } from', 'import type { ReactNode } from')
    .concat('\n', toastsServiceTs.replace(
      "from '@/services/Toasts/service.enums'",
      "from '@/services/Toasts/enums/Toasts.enums'",
    ).replace(
      "from '@/services/Toasts/service.interface'",
      "from '@/services/Toasts/Toasts.service'",
    )),
);

write(
  'services/Toasts/index.ts',
  `import { ToastType, ToastVariant } from '@/services/Toasts/enums/Toasts.enums';
import type {
  ToastAction,
  ToastData,
  ToastEntry,
  ToastIcon,
  ToastOptions,
  ToastsApi,
  ToastsServiceProps,
} from '@/services/Toasts/Toasts.service';
import { toastsService } from '@/services/Toasts/Toasts.service';

export {
  toastsService,
  type ToastAction,
  type ToastData,
  type ToastEntry,
  type ToastIcon,
  type ToastOptions,
  type ToastsApi,
  type ToastsServiceProps,
};

export namespace ToastsService {
  export type Props = ToastsServiceProps;

  export const ENUMS = {
    Type: ToastType,
    Variant: ToastVariant,
  };
}
`,
);

rm('services/Toasts/service.ts');
rm('services/Toasts/service.interface.ts');
rm('services/Toasts/service.enums.ts');

// --- Services: StorageLocal ---
const storageLocalIface = fs.readFileSync(
  path.join(SRC, 'services/StorageLocal/service.interface.ts'),
  'utf8',
);
const storageLocalService = fs.readFileSync(
  path.join(SRC, 'services/StorageLocal/service.ts'),
  'utf8',
);

write(
  'services/StorageLocal/StorageLocal.service.ts',
  storageLocalIface.concat(
    '\n',
    storageLocalService.replace(
      "from '@/services/StorageLocal/service.interface'",
      '',
    ).replace(
      'import type { StorageLocalServiceInterface } from \n',
      '',
    ),
  ),
);

write(
  'services/StorageLocal/index.ts',
  `import { StorageLocalService } from '@/services/StorageLocal/StorageLocal.service';
import type { StorageLocalServiceInterface } from '@/services/StorageLocal/StorageLocal.service';

export const storageLocalService = StorageLocalService.getInstance();

export namespace storageLocalService {
  export type Interface = StorageLocalServiceInterface;
}
`,
);

rm('services/StorageLocal/service.ts');
rm('services/StorageLocal/service.interface.ts');

// --- Services: StorageCookie ---
const cookieIface = fs.readFileSync(
  path.join(SRC, 'services/StorageCookie/service.interface.ts'),
  'utf8',
);
const cookieService = fs.readFileSync(
  path.join(SRC, 'services/StorageCookie/service.ts'),
  'utf8',
);

write(
  'services/StorageCookie/StorageCookie.service.ts',
  cookieIface.concat(
    '\n',
    cookieService.replace(
      "} from '@/services/StorageCookie/service.interface';",
      '} from __REMOVED__;',
    ).replace(
      /import type \{[^}]+\} from __REMOVED__;\n\n/,
      '',
    ),
  ),
);

write(
  'services/StorageCookie/index.ts',
  `import { StorageCookieService } from '@/services/StorageCookie/StorageCookie.service';
import type {
  StorageCookieServiceConfig,
  StorageCookieServiceInterface,
} from '@/services/StorageCookie/StorageCookie.service';

export const storageCookieService = StorageCookieService.getInstance();

export namespace storageCookieService {
  export type Interface = StorageCookieServiceInterface;
  export type Config = StorageCookieServiceConfig;
}
`,
);

rm('services/StorageCookie/service.ts');
rm('services/StorageCookie/service.interface.ts');

console.log('Services migrated');