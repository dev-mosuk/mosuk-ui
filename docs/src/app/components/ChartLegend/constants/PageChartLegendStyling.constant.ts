import type { ApiItem } from '@/shared/app/components/Api';

export const PageChartLegendStylingConstants: ApiItem[] = [
  {
    name: '--chart-legend-muted',
    typeSummary: 'token',
    type: 'color',
    description: 'Текст ChartLegend.Label.',
  },
  {
    name: '--chart-legend-swatch',
    typeSummary: 'token',
    type: 'color',
    description: 'Фон Indicator; переопределяется data-tone 1–5.',
  },
];