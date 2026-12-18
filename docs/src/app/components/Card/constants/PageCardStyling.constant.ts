import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageCardStylingIntro =
  'Палитра — props на Card (variant и др.). --card-* задаёт только kit.';

export const PageCardStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageCardStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageCardStylingCssVars: KitCssVarRow[] = [
  {
    name: '--card-bg',
    typeSummary: 'token',
    description: 'module CSS + data-variant. Фон.',
  },
  {
    name: '--card-color',
    typeSummary: 'token',
    description: 'module CSS. Текст.',
  },
  {
    name: '--card-border',
    typeSummary: 'token',
    description: 'module CSS. Рамка.',
  },
  {
    name: '--card-radius',
    typeSummary: 'token',
    description: 'module CSS. Скругление.',
  },
  {
    name: '--card-shadow',
    typeSummary: 'token',
    description: 'module CSS. Тень.',
  },
  {
    name: '--card-press',
    typeSummary: 'token',
    description: 'module CSS / press mode. Подсветка press.',
  },
  {
    name: '--card-muted',
    typeSummary: 'token',
    description: 'module CSS. Shimmer и muted слой.',
  },
  {
    name: '--card-variant',
    typeSummary: 'token',
    description: 'utilities. Внутренняя метка.',
  },
  {
    name: '--card-animation',
    typeSummary: 'token',
    description: 'utilities. shimmer.',
  },
  {
    name: '--card-press',
    typeSummary: 'token',
    description: 'utilities card-press-*. Режим press.',
  },
];

export const PageCardStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Card — prop variant.',
  },
  {
    name: 'data-animation',
    typeSummary: 'attr',
    description: 'Card — prop animation.',
  },
  {
    name: 'data-press',
    typeSummary: 'attr',
    description: 'Card — prop press.',
  },
  {
    name: 'data-disabled',
    typeSummary: 'attr',
    description: 'Card — isDisabled.',
  },
];

export const PageCardAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
