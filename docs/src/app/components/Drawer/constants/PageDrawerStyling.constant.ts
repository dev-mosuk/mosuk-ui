import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageDrawerStylingIntro =
  'Палитра — props на Drawer.Viewport.Popup (variant и др.). --drawer-* задаёт только kit.';

export const PageDrawerStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageDrawerStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageDrawerStylingCssVars: KitCssVarRow[] = [
  {
    name: '--drawer-bg',
    typeSummary: 'token',
    description: 'module CSS + variant/direction. Фон sheet.',
  },
  {
    name: '--drawer-color',
    typeSummary: 'token',
    description: 'module CSS. Текст.',
  },
  {
    name: '--drawer-border',
    typeSummary: 'token',
    description: 'module CSS. Граница.',
  },
  {
    name: '--drawer-shadow',
    typeSummary: 'token',
    description: 'module CSS. Тень.',
  },
  {
    name: '--drawer-variant',
    typeSummary: 'token',
    description: 'utilities. Внутренняя метка.',
  },
  {
    name: '--drawer-direction',
    typeSummary: 'token',
    description: 'utilities drawer-direction-*. Сторона sheet.',
  },
  {
    name: '--drawer-swipe-progress',
    typeSummary: 'token',
    description: 'runtime Base UI. Swipe dismiss.',
  },
  {
    name: '--drawer-swipe-movement-x/y',
    typeSummary: 'token',
    description: 'runtime. Transform swipe.',
  },
  {
    name: '--bleed',
    typeSummary: 'token',
    description: 'module CSS root. Отступ от края viewport.',
  },
];

export const PageDrawerStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Drawer.Viewport.Popup — prop variant.',
  },
  {
    name: 'data-direction',
    typeSummary: 'attr',
    description: 'Drawer.Viewport.Popup — prop direction.',
  },
];

export const PageDrawerAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
