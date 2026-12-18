import type { ApiItem } from '@/shared/app/components/Api';

export const PageStorageCookieApiConstants: ApiItem[] = [
  {
    name: 'key',
    typeSummary: 'string',
    type: 'string (аргумент хука)',
    description: 'Ключ записи в хранилище.',
  },
  {
    name: 'value',
    typeSummary: 'union',
    type: 'T | null',
    description: 'Текущее значение в React state.',
  },
  {
    name: 'create',
    typeSummary: 'function',
    type: 'create(value: T, config?: Partial<StorageCookieServiceConfig>) => void',
    description: 'Пишет значение и обновляет state.',
  },
  {
    name: 'read',
    typeSummary: 'function',
    type: '() => T | null',
    description: 'Читает из хранилища без обязательной подписки UI.',
  },
  {
    name: 'update',
    typeSummary: 'function',
    type: 'update(value: Partial<T>, config?: Partial<StorageCookieServiceConfig>) => void',
    description: 'Частичное обновление объекта.',
  },
  {
    name: 'delete',
    typeSummary: 'function',
    type: 'delete(config?: Partial<StorageCookieServiceConfig>) => void',
    description: 'Удаляет ключ и сбрасывает state.',
  },
];
