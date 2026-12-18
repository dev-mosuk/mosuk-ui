import type { ApiItem } from '@/shared/app/components/Api';

export const PageChartLegendApiRootConstants: ApiItem[] = [
  {
    name: 'indicator',
    typeSummary: 'union',
    type: "ChartLegend.ENUMS.Indicator | 'dot' | 'line'",
    defaultValue: "'dot'",
    description: 'Форма маркера для всех Item.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на корень (flex, gap).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Элементы Item.',
  },
];

export const PageChartLegendApiItemConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Indicator и Label.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на строку Item.',
  },
];

export const PageChartLegendApiIndicatorConstants: ApiItem[] = [
  {
    name: 'tone',
    typeSummary: 'union',
    type: "ChartLegend.ENUMS.Tone | '1' | '2' | '3' | '4' | '5'",
    defaultValue: "'1'",
    description: 'Тон маркера из палитры chart.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на span маркера.',
  },
];

export const PageChartLegendApiLabelConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст легенды.',
  },
];
