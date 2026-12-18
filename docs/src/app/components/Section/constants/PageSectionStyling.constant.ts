import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageSectionStylingIntro =
  'Section задаёт вертикальный gap через module CSS. Публичных --section-* для потребителя нет.';

export const PageSectionStylingVariantNote =
  'Используйте `as` для семантики (`section`, `article`); отступы — `className`.';

export const PageSectionStylingClassNameNote =
  'className — layout; триггеры overlay — Button.';

export const PageSectionStylingCssVars: KitCssVarRow[] = [
  // нет публичных CSS vars
];

export const PageSectionStylingDataAttrs: KitCssVarRow[] = [
  // нет
];

export const PageSectionAccessibilityBullets = [
  'Выбирайте семантический тег через `as` при необходимости.',
  'Заголовки секций — Typography с корректной иерархии h1–h6 в children.',
  'Section не интерактивен — не вешайте role=button на корень.',
];
