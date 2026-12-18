import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PagePopoverStylingIntro =
  'Палитра — props на Popover.Overview.Popup (variant и др.). --popover-* задаёт только kit.';

export const PagePopoverStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PagePopoverStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PagePopoverStylingCssVars: KitCssVarRow[] = [
  {
    name: '--popover-bg',
    typeSummary: 'token',
    description: 'module CSS + data-variant. Фон.',
  },
  {
    name: '--popover-color',
    typeSummary: 'token',
    description: 'module CSS. Текст.',
  },
  {
    name: '--popover-border',
    typeSummary: 'token',
    description: 'module CSS. Рамка.',
  },
  {
    name: '--popover-radius',
    typeSummary: 'token',
    description: 'module CSS. Радиус.',
  },
  {
    name: '--popover-shadow',
    typeSummary: 'token',
    description: 'module CSS. Тень.',
  },
  {
    name: '--popover-variant',
    typeSummary: 'token',
    description: 'utilities. Внутренняя метка.',
  },
];

export const PagePopoverStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Popover.Overview.Popup — prop variant.',
  },
];

export const PagePopoverAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
