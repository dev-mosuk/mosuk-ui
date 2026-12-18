import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageBreadcrumbsStylingIntro =
  'Палитра — props на Breadcrumbs (variant и др.). --breadcrumbs-* задаёт только kit.';

export const PageBreadcrumbsStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageBreadcrumbsStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageBreadcrumbsStylingCssVars: KitCssVarRow[] = [
  // нет публичных CSS vars
];

export const PageBreadcrumbsStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-size',
    typeSummary: 'attr',
    description: 'Breadcrumbs — prop size (Button scale).',
  },
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Breadcrumbs — prop variant.',
  },
];

export const PageBreadcrumbsAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
