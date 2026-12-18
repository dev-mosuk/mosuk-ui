import type { ApiItem } from '@/shared/app/components/Api';

export const PageChartTooltipStylingConstants: ApiItem[] = [
  {
    name: '--tooltip-bg',
    typeSummary: 'token',
    type: 'color',
    description: 'Фон surface; ветки data-variant на .chartTooltip.',
  },
  {
    name: '--tooltip-color',
    typeSummary: 'token',
    type: 'color',
    description: 'Основной текст, ChartTooltip.Value.',
  },
  {
    name: '--tooltip-border',
    typeSummary: 'token',
    type: 'color',
    description: 'Рамка корня.',
  },
  {
    name: '--tooltip-radius',
    typeSummary: 'token',
    type: 'length',
    description: 'Скругление корня.',
  },
  {
    name: '--tooltip-shadow',
    typeSummary: 'token',
    type: 'shadow',
    description: 'Тень primary variant.',
  },
  {
    name: '--chart-tooltip-muted',
    typeSummary: 'token',
    type: 'color',
    description: 'Header и Label.',
  },
  {
    name: '--chart-tooltip-indicator',
    typeSummary: 'token',
    type: 'color',
    description: 'Маркер; Indicator color задаёт inline.',
  },
];