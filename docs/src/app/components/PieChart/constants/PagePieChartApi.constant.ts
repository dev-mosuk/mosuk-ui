import type { ApiItem } from '@/shared/app/components/Api';

export const PagePieChartApiRootConstants: ApiItem[] = [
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
    description: 'Слоты Pie, Tooltip.',
  },
];

export const PagePieChartApiPieConstants: ApiItem[] = [
  {
    name: 'data',
    typeSummary: 'array',
    type: 'Record<string, number | string>[]',
    description: 'Данные сегментов.',
  },
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ значения.',
  },
  {
    name: 'nameKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ подписи.',
  },
  {
    name: 'innerRadius',
    typeSummary: 'string',
    type: 'string | number | undefined',
    description: 'Внутренний радиус donut.',
  },
  {
    name: 'outerRadius',
    typeSummary: 'string',
    type: 'string | number | undefined',
    description: 'Внешний радиус.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Pie props',
    description: 'Пропы Recharts Pie.',
  },
];

export const PagePieChartApiCellConstants: ApiItem[] = [
  {
    name: 'fill',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Цвет сегмента.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Cell props',
    description: 'Пропы Recharts Cell.',
  },
];

export const PagePieChartApiLabelConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'string',
    type: 'ReactNode',
    description: 'Контент в центре donut.',
  },
  {
    name: 'position',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Позиция label.',
  },
];

export const PagePieChartApiTooltipConstants: ApiItem[] = [
  {
    name: 'content',
    typeSummary: 'node',
    type: 'ReactElement | ContentRenderer',
    description: 'Обычно <PieChart.TooltipContent />.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Tooltip props',
    description: 'Пропы Recharts Tooltip.',
  },
];

export const PagePieChartApiTooltipContentConstants: ApiItem[] = [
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
];
