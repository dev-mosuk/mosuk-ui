import type { KitCssVarRow } from '@/shared/app/design/PageKitStylingSection';

export const PageAccordionStylingIntro =
  'Палитра аккордеона — через props `Accordion.Content` (`variant`, `isShadow`). CSS-переменные `--accordion-*` задаёт только kit; не пробрасывайте их через `style` на родителе.';

export const PageAccordionStylingVariantNote =
  '`variant`: primary | secondary | tertiary на `Accordion.Content`. `isShadow` включает fade при анимации высоты панели.';

export const PageAccordionStylingClassNameNote =
  '`className` — layout (отступы, ширина). Цвет фона панели — только `variant`, не arbitrary CSS variables.';

export const PageAccordionStylingCssVars: KitCssVarRow[] = [
  {
    name: '--accordion-header-color',
    typeSummary: 'token',
    description: ':root / dark theme в module CSS. Цвет текста триггера.',
  },
  {
    name: '--accordion-header-color-hover',
    typeSummary: 'token',
    description: 'Тема. Hover триггера.',
  },
  {
    name: '--accordion-header-muted',
    typeSummary: 'token',
    description: 'Тема. Иконка в Header.',
  },
  {
    name: '--accordion-content-color',
    typeSummary: 'token',
    description: 'Тема. Текст панели.',
  },
  {
    name: '--accordion-content-bg',
    typeSummary: 'token',
    description: 'Тема + data-variant на Content. Фон панели.',
  },
  {
    name: '--accordion-content-shadow-size',
    typeSummary: 'length',
    description: 'Module CSS на .content. Высота fade (40px) при isShadow.',
  },
  {
    name: '--accordion-content-variant',
    typeSummary: 'internal',
    description: 'Utilities accordion-content-variant-*. Внутренняя метка, не override снаружи.',
  },
  {
    name: '--accordion-panel-height',
    typeSummary: 'runtime',
    description: 'Base UI Accordion. Высота открытой панели.',
  },
];

export const PageAccordionStylingDataAttrs: KitCssVarRow[] = [
  {
    name: 'data-variant',
    typeSummary: 'attr',
    description: 'Accordion.Content — значение prop variant.',
  },
  {
    name: 'data-shadow',
    typeSummary: 'attr',
    description: 'Accordion.Content — isShadow включён.',
  },
  {
    name: 'data-shadow-active',
    typeSummary: 'attr',
    description: 'Accordion.Content — идёт transition высоты.',
  },
  {
    name: 'data-panel-open',
    typeSummary: 'attr',
    description: 'Trigger в Header — панель открыта.',
  },
];

export const PageAccordionAccessibilityBullets = [
  'Триггер секции — кнопка с видимым текстом в Accordion.Header.',
  'Декоративные иконки — aria-hidden.',
  'orientation управляет стрелками roving focus между секциями.',
  'isDisabled на корне и Item отключает активацию без HTML disabled на произвольных div.',
];