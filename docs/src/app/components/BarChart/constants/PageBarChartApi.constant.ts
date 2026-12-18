import type { ApiItem } from '@/shared/app/components/Api';

export const PageBarChartApiRootConstants: ApiItem[] = [
  {
    name: 'data',
    typeSummary: 'array',
    type: 'Record<string, number | string>[] | undefined',
    description: 'Массив точек данных.',
  },
  {
    name: 'layout',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Ориентация: vertical даёт горизонтальные бары.',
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

export const PageBarChartApiGridConstants: ApiItem[] = [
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

export const PageBarChartApiXAxisConstants: ApiItem[] = [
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

export const PageBarChartApiYAxisConstants: ApiItem[] = [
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

export const PageBarChartApiBarConstants: ApiItem[] = [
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

export const PageBarChartApiTooltipConstants: ApiItem[] = [
  {
    name: 'content',
    typeSummary: 'node',
    type: 'ReactElement | ContentRenderer',
    description: 'Обычно <BarChart.TooltipContent /> или кастомный ChartTooltip.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Tooltip props',
    description: 'Пропы Recharts Tooltip.',
  },
];

export const PageBarChartApiTooltipContentConstants: ApiItem[] = [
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
