import type { ApiItem } from '@/shared/app/components/Api';

export const PageBarChartStylingConstants: ApiItem[] = [
  {
    name: '--bar-chart-tick',
    typeSummary: 'token',
    type: 'color',
    description: 'Подписи осей.',
  },
  {
    name: '--bar-chart-grid',
    typeSummary: 'token',
    type: 'color',
    description: 'Линии CartesianGrid.',
  },
  {
    name: '--bar-chart-cursor',
    typeSummary: 'token',
    type: 'color',
    description: 'Заливка подсветки столбца под курсором (fill, не stroke).',
  },
];