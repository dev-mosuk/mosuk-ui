import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageObserverStylingIntro =
  'Observer — layout-обёртка (sticky aside). Kit не экспонирует palette CSS variables.';

export const PageObserverStylingVariantNote =
  'Только `className` и `as` (по умолчанию `aside`).';

export const PageObserverStylingClassNameNote =
  'Типично: `sticky top-*`, ширина колонки TOC.';

export const PageObserverStylingCssVars: KitCssVarRow[] = [
  // нет публичных CSS vars
];

export const PageObserverStylingDataAttrs: KitCssVarRow[] = [
  // нет
];

export const PageObserverAccessibilityBullets = [
  'Используйте `as="aside"` или `nav` для TOC, если это навигация по заголовкам.',
  'Ссылки внутри Observer — обычные kit Link с понятным текстом.',
  'Не блокируйте скролл страницы только ради sticky — проверьте на клавиатуре.',
];
