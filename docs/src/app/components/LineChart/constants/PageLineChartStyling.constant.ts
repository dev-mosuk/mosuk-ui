import type { ApiItem } from '@/shared/app/components/Api';

export const PageLineChartStylingConstants: ApiItem[] = [
  {
    name: '--line-chart-tick',
    typeSummary: 'token',
    type: 'color',
    description: 'Подписи осей.',
  },
  {
    name: '--line-chart-grid',
    typeSummary: 'token',
    type: 'color',
    description: 'Сетка.',
  },
  {
    name: '--line-chart-cursor',
    typeSummary: 'token',
    type: 'color',
    description: 'Штриховая линия курсора (stroke).',
  },
  {
    name: '--line-chart-dot-stroke',
    typeSummary: 'token',
    type: 'color',
    description: 'Обводка active dot.',
  },
];