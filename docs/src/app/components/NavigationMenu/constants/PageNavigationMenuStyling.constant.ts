import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageNavigationMenuStylingIntro =
  'Палитра — props на NavigationMenu.Overview.Popup (variant и др.). --navigation-menu-* задаёт только kit.';

export const PageNavigationMenuStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageNavigationMenuStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageNavigationMenuStylingCssVars: KitCssVarRow[] = [
  {
    name: '--navigation-menu-bg',
    typeSummary: 'token',
    description: 'module CSS. Фон выпадашки.',
  },
  {
    name: '--navigation-menu-color',
    typeSummary: 'token',
    description: 'module CSS. Текст.',
  },
  {
    name: '--navigation-menu-border',
    typeSummary: 'token',
    description: 'module CSS. Рамка.',
  },
  {
    name: '--navigation-menu-radius',
    typeSummary: 'token',
    description: 'module CSS. Радиус.',
  },
  {
    name: '--navigation-menu-shadow',
    typeSummary: 'token',
    description: 'module CSS. Тень.',
  },
  {
    name: '--navigation-menu-variant',
    typeSummary: 'token',
    description: 'utilities. Внутренняя метка.',
  },
];

export const PageNavigationMenuStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'NavigationMenu.Overview.Popup — prop variant.',
  },
];

export const PageNavigationMenuAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
