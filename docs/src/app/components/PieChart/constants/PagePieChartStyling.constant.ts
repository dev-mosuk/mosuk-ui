import type { ApiItem } from '@/shared/app/components/Api';

export const PagePieChartStylingConstants: ApiItem[] = [
  {
    name: '--pie-chart-label',
    typeSummary: 'token',
    type: 'color',
    description: 'Подписи секторов (.recharts-pie-label-text).',
  },
  {
    name: '--pie-chart-label-line',
    typeSummary: 'token',
    type: 'color',
    description: 'Линии-выноски к подписям.',
  },
  {
    name: '--pie-chart-center',
    typeSummary: 'token',
    type: 'color',
    description: 'Текст PieChart.Label в центре.',
  },
];