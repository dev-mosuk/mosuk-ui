import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageDialogStylingIntro =
  'Палитра — props на Dialog.Viewport.Popup (variant и др.). --dialog-* задаёт только kit.';

export const PageDialogStylingVariantNote =
  'Не переопределяйте CSS variables на родителе; используйте variant/orientation/size.';

export const PageDialogStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageDialogStylingCssVars: KitCssVarRow[] = [
  {
    name: '--dialog-bg',
    typeSummary: 'token',
    description: 'module CSS + data-variant. Фон модалки.',
  },
  {
    name: '--dialog-color',
    typeSummary: 'token',
    description: 'module CSS. Текст.',
  },
  {
    name: '--dialog-border',
    typeSummary: 'token',
    description: 'module CSS. Рамка.',
  },
  {
    name: '--dialog-shadow',
    typeSummary: 'token',
    description: 'module CSS. Тень.',
  },
  {
    name: '--dialog-variant',
    typeSummary: 'token',
    description: 'utilities. Внутренняя метка.',
  },
  {
    name: '--bleed',
    typeSummary: 'token',
    description: 'module CSS. Вертикальный отступ popup.',
  },
];

export const PageDialogStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Dialog.Viewport.Popup — prop variant.',
  },
];

export const PageDialogAccessibilityBullets = [
  "Триггер открытия — кнопка или kit Open с доступным именем.",
  "Не снимайте focus trap у модальных Dialog без замены на эквивалент a11y.",
  "Popup: variant задаёт контраст фона — не подменяйте CSS variables снаружи.",
  "Закрытие — kit Close или Escape (Base UI)."
];
