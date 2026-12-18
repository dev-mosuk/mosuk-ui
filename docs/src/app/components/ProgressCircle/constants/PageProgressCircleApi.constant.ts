import type { ApiItem } from '@/shared/app/components/Api';

export const PageProgressCircleApiRootConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '0',
    description: 'Текущее значение между min и max.',
  },
  {
    name: 'min',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '0',
    description: 'Минимум шкалы.',
  },
  {
    name: 'max',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '100',
    description: 'Максимум шкалы.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '12',
    description: 'Диаметр: множитель spacing (width = spacing × size). Не px.',
  },
  {
    name: 'stroke',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '1',
    description:
      'Толщина кольца: множитель spacing (stroke-width = spacing × stroke).',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline'",
    defaultValue: "'primary'",
    description: 'Цвет track (zinc). Fill всегда primary-500.',
  },
  {
    name: 'isLoading',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Неопределённый прогресс (indeterminate animation).',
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
    description:
      'Обычно ProgressCircle.Indicator; прочий контент - в центре круга.',
  },
];

export const PageProgressCircleApiIndicatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на SVG-индикатор.',
  },
];
