import type { ApiItem } from '@/shared/app/components/Api';

export const PageStorageCookieApiConstants: ApiItem[] = [
  {
    name: 'create',
    typeSummary: 'function',
    type: 'create<T>(key: string, value: T, config?: Partial<StorageCookieServiceConfig>): void',
    description: 'Создаёт запись.',
  },
  {
    name: 'read',
    typeSummary: 'function',
    type: 'read<T>(key: string): T | null',
    description: 'Читает запись или null.',
  },
  {
    name: 'update',
    typeSummary: 'function',
    type: 'update<T>(key: string, value: Partial<T>, config?: Partial<StorageCookieServiceConfig>): void',
    description: 'Частично обновляет объект.',
  },
  {
    name: 'delete',
    typeSummary: 'function',
    type: 'delete(key: string, config?: Partial<StorageCookieServiceConfig>): void',
    description: 'Удаляет запись.',
  },
  {
    name: 'Config.secure',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'Флаг Secure cookie.',
  },
  {
    name: 'Config.sameSite',
    typeSummary: 'union',
    type: "'Lax' | 'Strict' | 'None'",
    description: 'SameSite.',
  },
  {
    name: 'Config.expires',
    typeSummary: 'number',
    type: 'number',
    description: 'Срок жизни.',
  },
  {
    name: 'Config.path',
    typeSummary: 'string',
    type: 'string',
    description: 'Path cookie.',
  },
  {
    name: 'Config.domain',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Domain cookie.',
  },
];
