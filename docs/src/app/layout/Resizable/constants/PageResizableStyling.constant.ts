import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageResizableStylingIntro =
  'Цвет handle задаётся --resizable-handle-* в module CSS (тема). Потребитель не override через style на Group.';

export const PageResizableStylingVariantNote =
  'Размеры панелей — props Panel (`defaultSize`, `minSize`). Handle стилизует kit.';

export const PageResizableStylingClassNameNote =
  'className на Group/Panel — layout; не перекрашивайте handle через arbitrary --resizable-*.';

export const PageResizableStylingCssVars: KitCssVarRow[] = [
  {
    name: '--resizable-handle-color',
    typeSummary: 'token',
    description: 'module CSS theme. Цвет handle.',
  },
  {
    name: '--resizable-handle-color-active',
    typeSummary: 'token',
    description: 'module CSS. Handle при drag.',
  },
];

export const PageResizableStylingDataAttrs: KitCssVarRow[] = [
  // нет
];

export const PageResizableAccessibilityBullets = [
  "Handle resizable — pointer target достаточного размера; не скрывайте focus ring без замены.",
  "Панели сохраняют читаемый порядок DOM для скринридера."
];
