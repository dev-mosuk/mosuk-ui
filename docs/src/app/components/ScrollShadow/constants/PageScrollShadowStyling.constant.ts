import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageScrollShadowStylingIntro =
  'Палитра — props на ScrollShadow (variant и др.). --scroll-shadow-* задаёт только kit.';

export const PageScrollShadowStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageScrollShadowStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageScrollShadowStylingCssVars: KitCssVarRow[] = [
  {
    name: '--scroll-shadow-color',
    typeSummary: 'token',
    description: 'module CSS + data-variant. Цвет маски.',
  },
  {
    name: '--scroll-shadow-size',
    typeSummary: 'token',
    description: 'prop size / utility. Размер fade.',
  },
  {
    name: '--scroll-shadow-size-prop',
    typeSummary: 'token',
    description: 'module default. Fallback 40px.',
  },
  {
    name: '--scroll-shadow-orientation',
    typeSummary: 'token',
    description: 'utilities. vertical/horizontal.',
  },
  {
    name: '--scroll-shadow-variant',
    typeSummary: 'token',
    description: 'utilities. primary…tertiary.',
  },
  {
    name: '--scroll-shadow-start-fade',
    typeSummary: 'token',
    description: 'runtime scroll. Начало градиента.',
  },
  {
    name: '--scroll-shadow-end-fade',
    typeSummary: 'token',
    description: 'runtime scroll. Конец градиента.',
  },
  {
    name: '--scroll-shadow-offset',
    typeSummary: 'token',
    description: 'prop offset. Inset маски.',
  },
  {
    name: '--scroll-shadow-scrollbar',
    typeSummary: 'token',
    description: 'prop scrollbar. Учёт scrollbar.',
  },
];

export const PageScrollShadowStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-orientation',
    typeSummary: 'attr',
    description: 'ScrollShadow — prop orientation.',
  },
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'ScrollShadow — prop variant.',
  },
  {
    name: 'data-scroll-shadow-mode',
    typeSummary: 'attr',
    description: 'ScrollShadow — visibility режим.',
  },
  {
    name: 'data-scrollbar',
    typeSummary: 'attr',
    description: 'ScrollShadow — prop scrollbar.',
  },
];

export const PageScrollShadowAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
