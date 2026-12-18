import type { ApiItem } from '@/shared/app/components/Api';

export const PageTimePickerApiConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'Time',
    type: 'Time | null | undefined',
    description: 'Контролируемое время.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'Time',
    type: 'Time | null | undefined',
    defaultValue: 'null',
    description: 'Начальное время без контроля снаружи.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(value: Time | null) => void',
    description: 'Колбэк при выборе времени.',
  },
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string | undefined',
    defaultValue: "'--:--'",
    description: 'Текст, когда значение пустое.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Отключает открытие и выбор.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Только чтение без изменения значения.',
  },
  {
    name: 'isInvalid',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Состояние ошибки валидации.',
  },
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое открытие поповера.',
  },
  {
    name: 'defaultOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Начальное открытие поповера.',
  },
  {
    name: 'onOpenChange',
    typeSummary: 'function',
    type: '(isOpen: boolean) => void',
    description: 'Колбэк при открытии или закрытии.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на триггер.',
  },
];