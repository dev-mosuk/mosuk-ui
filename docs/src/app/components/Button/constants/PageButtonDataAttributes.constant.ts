import type { ApiItem } from '@/shared/app/components/Api';

export const PageButtonDataAttributesConstants: ApiItem[] = [
  {
    name: 'data-variant',
    typeSummary: 'data',
    type: 'string',
    description: 'Пишется из prop `variant`. Палитра из kit CSS — не задавать вручную.',
  },
  {
    name: 'data-size',
    typeSummary: 'data',
    type: 'string',
    description: 'Пишется из prop `size` (число spacing). Влияет на высоту и типографику.',
  },
  {
    name: 'data-format',
    typeSummary: 'data',
    type: "'button' | 'icon'",
    description: 'Пишется из prop `format`. icon — квадрат под одну иконку.',
  },
  {
    name: 'data-press',
    typeSummary: 'data',
    type: 'string',
    description: 'Пишется из prop `press`. Управляет scale / highlight / ripple.',
  },
  {
    name: 'data-animation',
    typeSummary: 'data',
    type: "'none' | 'shimmer'",
    description: 'Пишется из prop `animation`. Отключается при `isLoading`.',
  },
  {
    name: 'data-disabled',
    typeSummary: 'data',
    type: 'present | absent',
    description: 'Kit при `isDisabled` / `isLoading`. Потребитель не выставляет.',
  },
  {
    name: 'data-loading',
    typeSummary: 'data',
    type: 'present | absent',
    description: 'Kit при `isLoading`. Потребитель не выставляет.',
  },
  {
    name: 'data-active',
    typeSummary: 'data',
    type: 'present | absent',
    description: 'Prop `isActive` или наследование с потомка с `data-active`.',
  },
];