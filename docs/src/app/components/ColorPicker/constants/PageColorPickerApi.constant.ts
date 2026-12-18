import type { ApiItem } from '@/shared/app/components/Api';

export const PageColorPickerApiRootConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'Color',
    type: 'Color | undefined',
    description: 'Контролируемое значение.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'Color',
    type: 'Color | undefined',
    description: 'Начальное значение.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(value: Color) => void',
    description: 'Колбэк при изменении цвета.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает открытие и дочерние контролы.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на обёртку триггера.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Trigger и Popover.',
  },
];

export const PageColorPickerApiTriggerConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на кнопку-триггер.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно ColorSwatch или подпись.',
  },
];

export const PageColorPickerApiPopoverConstants: ApiItem[] = [
  {
    name: 'placement',
    typeSummary: 'string',
    type: 'Placement | undefined',
    defaultValue: "'bottom left'",
    description: 'Позиция поповера относительно триггера.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Popover.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Панель с ColorArea, ColorSlider и т.д.',
  },
];