import type { ApiItem } from '@/shared/app/components/Api';

export const PageComposedChartApiRootConstants: ApiItem[] = [
  {
    name: 'data',
    typeSummary: 'array',
    type: 'Record<string, number | string>[] | undefined',
    description: 'Массив точек данных.',
  },
  {
    name: 'margin',
    typeSummary: 'object',
    type: '{ top?: number; right?: number; bottom?: number; left?: number }',
    defaultValue: '{ top: 8, right: 8, bottom: 0, left: 0 }',
    description: 'Отступы области графика.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на корень - задайте высоту (h-64).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Слоты осей, серий, Grid и Tooltip.',
  },
];

export const PageComposedChartApiGridConstants: ApiItem[] = [
  {
    name: 'vertical',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Вертикальные линии сетки.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts CartesianGrid props',
    description: 'Пропы Recharts CartesianGrid.',
  },
];

export const PageComposedChartApiXAxisConstants: ApiItem[] = [
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Ключ поля для оси X.',
  },
  {
    name: 'isHidden',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Скрыть ось (вместо Recharts hide).',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts XAxis props',
    description: 'Пропы Recharts XAxis.',
  },
];

export const PageComposedChartApiYAxisConstants: ApiItem[] = [
  {
    name: 'width',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Ширина оси Y.',
  },
  {
    name: 'isHidden',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Скрыть ось (вместо Recharts hide).',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts YAxis props',
    description: 'Пропы Recharts YAxis.',
  },
];

export const PageComposedChartApiBarConstants: ApiItem[] = [
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ серии в data.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Bar props',
    description: 'Пропы Recharts Bar.',
  },
];

export const PageComposedChartApiLineConstants: ApiItem[] = [
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ серии в data.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Line props',
    description: 'Пропы Recharts Line.',
  },
];

export const PageComposedChartApiAreaConstants: ApiItem[] = [
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ серии в data.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Area props',
    description: 'Пропы Recharts Area.',
  },
];

export const PageComposedChartApiTooltipConstants: ApiItem[] = [
  {
    name: 'content',
    typeSummary: 'node',
    type: 'ReactElement | ContentRenderer',
    description: 'Обычно <ComposedChart.TooltipContent /> или кастомный ChartTooltip.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Tooltip props',
    description: 'Пропы Recharts Tooltip.',
  },
];

export const PageComposedChartApiTooltipContentConstants: ApiItem[] = [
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
    description: 'Скрыть заголовок tooltip.',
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
