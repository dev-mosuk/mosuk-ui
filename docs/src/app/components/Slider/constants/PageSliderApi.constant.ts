import type { ApiItem } from '@/shared/app/components/Api';

export const PageSliderApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '5',
    description:
      'Высота control: множитель spacing (height = spacing × size). Не px.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline'",
    defaultValue: "'primary'",
    description: 'Вид track: заливка zinc или outline-обводка.',
  },
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Направление слайдера.',
  },
  {
    name: 'thumbAlignment',
    typeSummary: 'union',
    type: "'center' | 'edge' | 'edge-client-only'",
    defaultValue: "'edge'",
    description: 'Выравнивание thumb на краях control (kit default edge).',
  },
  {
    name: 'min',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '0',
    description: 'Минимум шкалы.',
  },
  {
    name: 'max',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '100',
    description: 'Максимум шкалы.',
  },
  {
    name: 'step',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '1',
    description: 'Шаг значения.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Отключает взаимодействие.',
  },
  {
    name: 'value',
    typeSummary: 'union',
    type: 'number | number[] | undefined',
    description: 'Контролируемое значение. Для range - массив.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'union',
    type: 'number | number[] | undefined',
    description: 'Начальное значение без контроля снаружи.',
  },
  {
    name: 'onValueChange',
    typeSummary: 'function',
    type: '(value: number | number[], eventDetails) => void',
    description: 'Колбэк при изменении значения.',
  },
  {
    name: 'onValueCommitted',
    typeSummary: 'function',
    type: '(value: number | number[], eventDetails) => void',
    description: 'Колбэк при отпускании (pointerup / commit).',
  },
  {
    name: 'format',
    typeSummary: 'object',
    type: 'Intl.NumberFormatOptions | undefined',
    description: 'Формат отображения Slider.Value.',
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
    description: 'Value, Track (Indicator, Steps, Thumb).',
  },
];

export const PageSliderApiValueConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'function',
    type: '((formattedValues, values) => ReactNode) | null | undefined',
    description: 'Кастомный вывод. Без children - форматированные значения.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на output.',
  },
];

export const PageSliderApiTrackConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на track (внутри Control).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Indicator, Steps и Thumb.',
  },
];

export const PageSliderApiIndicatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на fill-индикатор.',
  },
];

export const PageSliderApiStepsConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на контейнер точек step.',
  },
];

export const PageSliderApiThumbConstants: ApiItem[] = [
  {
    name: 'index',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Индекс thumb для range (соответствует индексу в value).',
  },
  {
    name: 'disabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает конкретный thumb.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на thumb.',
  },
];
