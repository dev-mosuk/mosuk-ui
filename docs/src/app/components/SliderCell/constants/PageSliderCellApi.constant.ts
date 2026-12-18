import type { ApiItem } from '@/shared/app/components/Api';

export const PageSliderCellApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '9',
    description:
      'Высота cell: множитель spacing (height = spacing × size). Не px.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary'",
    defaultValue: "'primary'",
    description: 'Внешний вид ячейки: primary с тенью, secondary - плоскость.',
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
    description: 'Контролируемое значение.',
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
    description: 'Формат отображения SliderCell.Value.',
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
    description: 'Label, Value, Track, Indicator, Thumb.',
  },
];

export const PageSliderCellApiLabelConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст слева поверх track.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на label.',
  },
];

export const PageSliderCellApiValueConstants: ApiItem[] = [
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
    description: 'Дополнительные классы на value (справа).',
  },
];

export const PageSliderCellApiTrackConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на track (ячейка).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно CellSlider.Indicator.',
  },
];

export const PageSliderCellApiIndicatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на fill.',
  },
];

export const PageSliderCellApiThumbConstants: ApiItem[] = [
  {
    name: 'index',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Индекс thumb (для range).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на thumb.',
  },
];
