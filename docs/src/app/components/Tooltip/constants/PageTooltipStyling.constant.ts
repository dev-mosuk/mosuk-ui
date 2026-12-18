import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageTooltipStylingIntro =
  'Палитра — props на Tooltip.Content (variant и др.). --tooltip-* задаёт только kit.';

export const PageTooltipStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageTooltipStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageTooltipStylingCssVars: KitCssVarRow[] = [
  {
    name: '--tooltip-bg',
    typeSummary: 'token',
    description: 'module CSS + data-variant. Фон popup.',
  },
  {
    name: '--tooltip-color',
    typeSummary: 'token',
    description: 'module CSS + data-variant. Текст.',
  },
  {
    name: '--tooltip-border',
    typeSummary: 'token',
    description: 'module CSS. Рамка.',
  },
  {
    name: '--tooltip-radius',
    typeSummary: 'token',
    description: 'module CSS. Скругление.',
  },
  {
    name: '--tooltip-shadow',
    typeSummary: 'token',
    description: 'module CSS. Тень.',
  },
  {
    name: '--tooltip-variant',
    typeSummary: 'token',
    description: 'utilities tooltip-variant-*. Внутренняя метка variant.',
  },
];

export const PageTooltipStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Tooltip.Content — prop variant.',
  },
];

export const PageTooltipAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
