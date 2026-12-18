import type { ApiItem } from '@/shared/app/components/Api';

export const PageRadarChartStylingConstants: ApiItem[] = [
  {
    name: '--radar-chart-tick',
    typeSummary: 'token',
    type: 'color',
    description: 'Подписи polar angle и radius осей.',
  },
  {
    name: '--radar-chart-grid',
    typeSummary: 'token',
    type: 'color',
    description: 'Концентрическая и радиальная сетка.',
  },
];