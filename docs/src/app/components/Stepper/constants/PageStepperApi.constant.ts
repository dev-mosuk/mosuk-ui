import type { ApiItem } from '@/shared/app/components/Api';

export const PageStepperApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '6',
    description:
      'Диаметр шага: множитель spacing (width = spacing × size). Не px.',
  },
  {
    name: 'stroke',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '1',
    description: 'Толщина обводки шага и линии Progress в px (stroke × 1px).',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'outline' | 'fill'",
    defaultValue: "'outline'",
    description: 'Внешний вид шагов: outline или fill.',
  },
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Направление: horizontal или vertical.',
  },
  {
    name: 'step',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Контролируемый активный шаг (с нуля).',
  },
  {
    name: 'defaultStep',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '0',
    description: 'Начальный шаг без контроля снаружи.',
  },
  {
    name: 'onStepChange',
    typeSummary: 'function',
    type: '(step: number) => void',
    description:
      'Колбэк при клике по шагу. Без него шаги не кликабельны (display only).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Stepper.Step и Stepper.Progress.',
  },
];

export const PageStepperApiStepConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'element',
    type: 'ElementType',
    defaultValue: "'button'",
    description: 'Полиморфный корневой элемент шага.',
  },
  {
    name: 'stroke',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Переопределяет stroke корня для этого шага (px).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент шага. Без children при complete показывается Check.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на шаг.',
  },
];

export const PageStepperApiProgressConstants: ApiItem[] = [
  {
    name: 'progress',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Явный fill 0..1. Без prop - 1 если step > index, иначе 0.',
  },
  {
    name: 'as',
    typeSummary: 'element',
    type: 'ElementType',
    defaultValue: "'figure'",
    description: 'Полиморфный корневой элемент линии.',
  },
  {
    name: 'stroke',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Переопределяет толщину линии (px).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Progress.',
  },
];

export const PageStepperApiUseStepperStepConstants: ApiItem[] = [
  {
    name: 'index',
    typeSummary: 'number',
    type: 'number',
    description: 'Индекс шага с нуля.',
  },
  {
    name: 'status',
    typeSummary: 'union',
    type: "'inactive' | 'active' | 'complete'",
    description: 'Статус шага относительно текущего step.',
  },
];
