import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageSeparatorStylingIntro =
  'Палитра — props на Separator (variant и др.). --separator-* задаёт только kit.';

export const PageSeparatorStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageSeparatorStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageSeparatorStylingCssVars: KitCssVarRow[] = [
  {
    name: '--separator-color',
    typeSummary: 'token',
    description: 'module CSS + data-variant. Цвет линии.',
  },
  {
    name: '--separator-orientation',
    typeSummary: 'token',
    description: 'utilities. horizontal/vertical.',
  },
  {
    name: '--separator-variant',
    typeSummary: 'token',
    description: 'utilities. primary/secondary.',
  },
];

export const PageSeparatorStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-orientation',
    typeSummary: 'attr',
    description: 'Separator — prop orientation.',
  },
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Separator — prop variant.',
  },
];

export const PageSeparatorAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
