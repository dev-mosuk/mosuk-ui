import type { ApiItem } from '@/shared/app/components/Api';

export const PageStorageLocalApiConstants: ApiItem[] = [
  {
    name: 'create',
    typeSummary: 'function',
    type: 'create<T>(key: string, value: T): void',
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
    type: 'update<T>(key: string, value: Partial<T>): void',
    description: 'Частично обновляет объект.',
  },
  {
    name: 'delete',
    typeSummary: 'function',
    type: 'delete(key: string): void',
    description: 'Удаляет запись.',
  },
];
