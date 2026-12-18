import type { ApiItem } from '@/shared/app/components/Api';

export const PageAreaChartStylingConstants: ApiItem[] = [
  {
    name: '--area-chart-tick',
    typeSummary: 'token',
    type: 'color',
    description: 'Подписи осей (.recharts-cartesian-axis-tick-value). :root и [data-theme=dark].',
  },
  {
    name: '--area-chart-grid',
    typeSummary: 'token',
    type: 'color',
    description: 'Линии CartesianGrid.',
  },
  {
    name: '--area-chart-cursor',
    typeSummary: 'token',
    type: 'color',
    description: 'Штриховая линия курсора tooltip.',
  },
  {
    name: '--area-chart-dot-stroke',
    typeSummary: 'token',
    type: 'color',
    description: 'Обводка active dot при наведении.',
  },
];