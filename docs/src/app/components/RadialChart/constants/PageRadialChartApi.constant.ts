import type { ApiItem } from '@/shared/app/components/Api';

export const PageRadialChartApiRootConstants: ApiItem[] = [
  {
    name: 'data',
    typeSummary: 'array',
    type: 'Record<string, number | string>[] | undefined',
    description: 'Массив значений.',
  },
  {
    name: 'innerRadius',
    typeSummary: 'string',
    type: 'string | number | undefined',
    description: 'Внутренний радиус.',
  },
  {
    name: 'outerRadius',
    typeSummary: 'string',
    type: 'string | number | undefined',
    description: 'Внешний радиус.',
  },
  {
    name: 'startAngle',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Начальный угол gauge.',
  },
  {
    name: 'endAngle',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Конечный угол gauge.',
  },
  {
    name: 'barSize',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Толщина дуги.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на корень - задайте высоту (h-72).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Слоты Bar, AngleAxis и Tooltip.',
  },
];

export const PageRadialChartApiAngleAxisConstants: ApiItem[] = [
  {
    name: 'domain',
    typeSummary: 'array',
    type: '[number, number] | undefined',
    description: 'Диапазон шкалы.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts PolarAngleAxis props',
    description: 'Пропы Recharts PolarAngleAxis.',
  },
];

export const PageRadialChartApiBarConstants: ApiItem[] = [
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ значения.',
  },
  {
    name: 'background',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Фоновая дуга.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts RadialBar props',
    description: 'Пропы Recharts RadialBar.',
  },
];

export const PageRadialChartApiCellConstants: ApiItem[] = [
  {
    name: 'fill',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Цвет сегмента.',
  },
];

export const PageRadialChartApiTooltipConstants: ApiItem[] = [
  {
    name: 'content',
    typeSummary: 'node',
    type: 'ReactElement | ContentRenderer',
    description: 'Обычно <RadialChart.TooltipContent />.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Tooltip props',
    description: 'Пропы Recharts Tooltip.',
  },
];

export const PageRadialChartApiTooltipContentConstants: ApiItem[] = [
  {
    name: 'indicator',
    typeSummary: 'union',
    type: "'dot' | 'line'",
    defaultValue: "'dot'",
    description: 'Форма индикатора.',
  },
];
