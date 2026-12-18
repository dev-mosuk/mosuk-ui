import type { ApiItem } from '@/shared/app/components/Api';

export const PageComposedChartStylingConstants: ApiItem[] = [
  {
    name: '--composed-chart-tick',
    typeSummary: 'token',
    type: 'color',
    description: 'Подписи осей.',
  },
  {
    name: '--composed-chart-grid',
    typeSummary: 'token',
    type: 'color',
    description: 'Сетка.',
  },
  {
    name: '--composed-chart-cursor',
    typeSummary: 'token',
    type: 'color',
    description: 'Курсор tooltip (штрих).',
  },
  {
    name: '--composed-chart-dot-stroke',
    typeSummary: 'token',
    type: 'color',
    description: 'Active dot на Line-слотах.',
  },
];