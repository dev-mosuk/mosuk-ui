import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageContextMenuStylingIntro =
  'Палитра — props на ContextMenu.Overview.Popup (variant и др.). --context-menu-* задаёт только kit.';

export const PageContextMenuStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageContextMenuStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageContextMenuStylingCssVars: KitCssVarRow[] = [
  {
    name: '--context-menu-bg',
    typeSummary: 'token',
    description: 'module CSS. Фон меню.',
  },
  {
    name: '--context-menu-color',
    typeSummary: 'token',
    description: 'module CSS. Текст.',
  },
  {
    name: '--context-menu-border',
    typeSummary: 'token',
    description: 'module CSS. Рамка.',
  },
  {
    name: '--context-menu-radius',
    typeSummary: 'token',
    description: 'module CSS. Радиус.',
  },
  {
    name: '--context-menu-shadow',
    typeSummary: 'token',
    description: 'module CSS. Тень.',
  },
  {
    name: '--context-menu-separator',
    typeSummary: 'token',
    description: 'module CSS. Цвет Separator в меню.',
  },
  {
    name: '--context-menu-variant',
    typeSummary: 'token',
    description: 'utilities. Внутренняя метка.',
  },
];

export const PageContextMenuStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'ContextMenu.Overview.Popup — prop variant.',
  },
];

export const PageContextMenuAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
