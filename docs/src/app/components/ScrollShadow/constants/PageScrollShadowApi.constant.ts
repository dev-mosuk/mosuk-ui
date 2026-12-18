import type { ApiItem } from '@/shared/app/components/Api';

export const PageScrollShadowApiRootConstants: ApiItem[] = [
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'vertical' | 'horizontal'",
    defaultValue: "'vertical'",
    description: 'Ось прокрутки.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '40',
    description: 'Длина fade-маски в px. Не spacing.',
  },
  {
    name: 'offset',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '0',
    description: 'Смещение прокрутки в px до появления тени.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Цвет фона контейнера (под маску fade).',
  },
  {
    name: 'visibility',
    typeSummary: 'union',
    type: "'auto' | 'both' | 'top' | 'bottom' | 'left' | 'right' | 'none'",
    defaultValue: "'auto'",
    description: 'Какие края подсвечивать. auto - по позиции скролла.',
  },
  {
    name: 'scrollbar',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '0',
    description:
      'Толщина scrollbar в spacing-единицах. 0 - скрыть нативный scrollbar.',
  },
  {
    name: 'isEnabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'true',
    description: 'Включает или отключает детект и fade.',
  },
  {
    name: 'onVisibilityChange',
    typeSummary: 'function',
    type: "(visibility: 'both' | 'top' | 'bottom' | 'left' | 'right' | 'none') => void",
    description: 'Колбэк при смене видимости краёв (не auto).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Прокручиваемое содержимое.',
  },
];
