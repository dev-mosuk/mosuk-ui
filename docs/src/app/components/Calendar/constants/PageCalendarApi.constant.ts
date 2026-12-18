import type { ApiItem } from '@/shared/app/components/Api';

export const PageCalendarApiConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    defaultValue: "'outline'",
    description: 'Визуальный стиль поверхности календаря.',
  },
  {
    name: 'value',
    typeSummary: 'union',
    type: 'DateValue | DateValue[] | null',
    description:
      'Контролируемое значение. Массив при selectionMode=multiple.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'union',
    type: 'DateValue | DateValue[] | null',
    description: 'Начальное значение (неконтролируемый режим).',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(value: DateValue | DateValue[] | null) => void',
    description: 'Вызывается при смене выбранной даты.',
  },
  {
    name: 'selectionMode',
    typeSummary: 'union',
    type: "'single' | 'multiple'",
    defaultValue: "'single'",
    description: 'Одна дата или несколько.',
  },
  {
    name: 'minValue',
    typeSummary: 'DateValue',
    type: 'DateValue',
    defaultValue: '1900-01-01',
    description: 'Минимально доступная дата.',
  },
  {
    name: 'maxValue',
    typeSummary: 'DateValue',
    type: 'DateValue',
    defaultValue: '2099-12-31',
    description: 'Максимально доступная дата.',
  },
  {
    name: 'isDateUnavailable',
    typeSummary: 'function',
    type: '(date: DateValue) => boolean',
    description: 'Помечает даты недоступными (выходные, занятые слоты).',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает взаимодействие.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Только просмотр, без смены выбора.',
  },
  {
    name: 'isYearPickerOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое открытие year picker.',
  },
  {
    name: 'defaultYearPickerOpen',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Начальное состояние year picker.',
  },
  {
    name: 'onYearPickerOpenChange',
    typeSummary: 'function',
    type: '(isOpen: boolean) => void',
    description: 'Колбэк смены open у year picker.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode | ((values) => ReactNode)',
    description: 'Header, Grid, YearPicker и связанные слоты.',
  },
  {
    name: 'Calendar.Header',
    typeSummary: 'compound',
    type: 'div',
    description: 'Шапка: NavButton и Heading / YearPickerTrigger.',
  },
  {
    name: 'Calendar.Grid',
    typeSummary: 'compound',
    type: 'table',
    description:
      'Сетка дней месяца. GridHeader + GridBody. weekdayStyle default short.',
  },
  {
    name: 'weekdayStyle',
    typeSummary: 'union',
    type: "'narrow' | 'short' | 'long'",
    defaultValue: "'short'",
    description: 'Формат подписей дней недели на Calendar.Grid.',
  },
  {
    name: 'Calendar.Cell',
    typeSummary: 'compound',
    type: 'td',
    description: 'Ячейка дня. Можно передать children-функцию и CellIndicator.',
  },
  {
    name: 'Calendar.YearPickerTrigger',
    typeSummary: 'compound',
    type: 'button',
    description: 'Переключатель оверлея выбора года вместо Heading.',
  },
  {
    name: 'Calendar.YearPickerGrid',
    typeSummary: 'compound',
    type: 'div',
    description: 'Оверлей сетки годов. YearPickerGridBody + YearPickerCell.',
  },
];
