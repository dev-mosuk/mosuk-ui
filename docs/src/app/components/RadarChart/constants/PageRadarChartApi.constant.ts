import type { ApiItem } from '@/shared/app/components/Api';

export const PageRadarChartApiRootConstants: ApiItem[] = [
  {
    name: 'data',
    typeSummary: 'array',
    type: 'Record<string, number | string>[] | undefined',
    description: 'Массив точек данных.',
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
    description: 'Слоты осей, Radar и Tooltip.',
  },
];

export const PageRadarChartApiGridConstants: ApiItem[] = [
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts PolarGrid props',
    description: 'Пропы Recharts PolarGrid.',
  },
];

export const PageRadarChartApiAngleAxisConstants: ApiItem[] = [
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Ключ категории.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts PolarAngleAxis props',
    description: 'Пропы Recharts PolarAngleAxis.',
  },
];

export const PageRadarChartApiRadiusAxisConstants: ApiItem[] = [
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts PolarRadiusAxis props',
    description: 'Пропы Recharts PolarRadiusAxis.',
  },
];

export const PageRadarChartApiRadarConstants: ApiItem[] = [
  {
    name: 'dataKey',
    typeSummary: 'string',
    type: 'string',
    description: 'Ключ серии.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Radar props',
    description: 'Пропы Recharts Radar.',
  },
];

export const PageRadarChartApiTooltipConstants: ApiItem[] = [
  {
    name: 'content',
    typeSummary: 'node',
    type: 'ReactElement | ContentRenderer',
    description: 'Обычно <RadarChart.TooltipContent />.',
  },
  {
    name: '…',
    typeSummary: 'Recharts',
    type: 'Recharts Tooltip props',
    description: 'Пропы Recharts Tooltip.',
  },
];

export const PageRadarChartApiTooltipContentConstants: ApiItem[] = [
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
