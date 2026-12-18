import type { ApiItem } from '@/shared/app/components/Api';

/** CSS custom properties для Button. Потребитель не задаёт на родителе — только props или редкий inline на host. */
export const PageButtonCssVarsConstants: ApiItem[] = [
  {
    name: '--button-bg',
    typeSummary: 'var',
    type: 'color',
    description: 'Kit sets по `data-variant`. Consumer must not set на обёртке.',
  },
  {
    name: '--button-color',
    typeSummary: 'var',
    type: 'color',
    description: 'Kit sets по variant.',
  },
  {
    name: '--button-border',
    typeSummary: 'var',
    type: 'color',
    description: 'Kit sets по variant.',
  },
  {
    name: '--button-radius',
    typeSummary: 'var',
    type: 'length',
    description: 'Kit sets по variant / size.',
  },
  {
    name: '--button-outline',
    typeSummary: 'var',
    type: 'color',
    description: 'Kit sets — focus ring палитра.',
  },
  {
    name: '--button-shadow',
    typeSummary: 'var',
    type: 'shadow',
    description: 'Kit sets по variant.',
  },
  {
    name: '--button-bg-hover',
    typeSummary: 'var',
    type: 'color',
    description: 'Kit sets — hover поверхность.',
  },
  {
    name: '--button-color-hover',
    typeSummary: 'var',
    type: 'color',
    description: 'Kit sets — hover текст.',
  },
  {
    name: '--button-border-hover',
    typeSummary: 'var',
    type: 'color',
    description: 'Kit sets — hover обводка.',
  },
  {
    name: '--button-size-prop',
    typeSummary: 'var',
    type: 'number',
    description: 'Kit sets из prop `size` (inline + default в module CSS).',
  },
  {
    name: '--button-size',
    typeSummary: 'var',
    type: 'length',
    description: '@utility button-size-* или наследование с host.',
  },
  {
    name: '--button-variant',
    typeSummary: 'var',
    type: 'string',
    description: '@utility button-variant-*; не подменять в приложении.',
  },
  {
    name: '--button-format',
    typeSummary: 'var',
    type: 'string',
    description: '@utility button-format-*.',
  },
  {
    name: '--button-animation',
    typeSummary: 'var',
    type: 'string',
    description: '@utility button-animation-*.',
  },
  {
    name: '--button-press',
    typeSummary: 'var',
    type: 'string',
    description: '@utility button-press-*.',
  },
  {
    name: '--press-inline-size',
    typeSummary: 'var',
    type: 'length',
    description: 'Kit writes в onPointerDown для press scale — не трогать.',
  },
  {
    name: '--press-x',
    typeSummary: 'var',
    type: 'length',
    description: 'Kit writes для ripple.',
  },
  {
    name: '--press-y',
    typeSummary: 'var',
    type: 'length',
    description: 'Kit writes для ripple.',
  },
];