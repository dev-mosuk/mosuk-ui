import type { ApiItem } from '@/shared/app/components/Api';

export const PageChartTooltipApiRootConstants: ApiItem[] = [
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'true',
    description: 'При false компонент не рендерится.',
  },
  {
    name: 'indicator',
    typeSummary: 'union',
    type: "'dot' | 'line'",
    defaultValue: "'dot'",
    description: 'Форма индикатора для Item.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "ChartTooltip.ENUMS.Variant | `${Variant}`",
    description: 'Вариант оформления (primary / secondary / tertiary).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на корень.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Header и Item слоты.',
  },
];

export const PageChartTooltipApiHeaderConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Заголовок tooltip.',
  },
];

export const PageChartTooltipApiItemConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Indicator, Label, Value.',
  },
];

export const PageChartTooltipApiIndicatorConstants: ApiItem[] = [
  {
    name: 'color',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'CSS-цвет маркера.',
  },
];

export const PageChartTooltipApiLabelConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись серии.',
  },
];

export const PageChartTooltipApiValueConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Значение.',
  },
];

export const PageChartTooltipApiContentConstants: ApiItem[] = [
  {
    name: 'active',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Как в Recharts: показывать tooltip.',
  },
  {
    name: 'payload',
    typeSummary: 'array',
    type: 'Recharts Payload[] | undefined',
    description: 'Серии для авто-разметки.',
  },
  {
    name: 'label',
    typeSummary: 'union',
    type: 'string | number | undefined',
    description: 'Заголовок (ось / категория).',
  },
  {
    name: 'indicator',
    typeSummary: 'union',
    type: "'dot' | 'line'",
    defaultValue: "'dot'",
    description: 'Форма индикатора серии.',
  },
  {
    name: 'isHeaderHidden',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Скрыть заголовок (label оси).',
  },
  {
    name: 'labelFormatter',
    typeSummary: 'function',
    type: '(label: string | number) => ReactNode',
    description: 'Форматтер заголовка.',
  },
  {
    name: 'valueFormatter',
    typeSummary: 'function',
    type: '(value: string | number) => ReactNode',
    description: 'Форматтер значений.',
  },
];
