import type { ApiItem } from '@/shared/app/components/Api';

export const PageProgressBarApiRootConstants: ApiItem[] = [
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
    defaultValue: '2',
    description:
      'Высота track: множитель spacing (height = spacing × size). Не px.',
  },

  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline'",
    defaultValue: "'primary'",
    description:
      'Вид track: primary / secondary / tertiary - заливка zinc; outline - transparent и обводка.',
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
    description: 'Обычно ProgressBar.Indicator.',
  },
];

export const PageProgressBarApiIndicatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на индикатор.',
  },
];
