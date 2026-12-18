import type { ApiItem } from '@/shared/app/components/Api';

export const PageCheckboxApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '4',
    description: 'Размер контрола в spacing-единицах.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline'",
    defaultValue: "'primary'",
    description:
      'Поверхность. Selected: primary/secondary - заливка primary на весь бокс; outline - transparent + primary border/icon.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'opacity' | 'scale'",
    defaultValue: "'opacity'",
    description: 'Анимация индикатора.',
  },
  {
    name: 'defaultSelected',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Начальное состояние для uncontrolled.',
  },
  {
    name: 'isSelected',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое состояние. Вместе с onChange.',
  },
  {
    name: 'isIndeterminate',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Промежуточное состояние (частичный выбор).',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(isSelected: boolean) => void',
    description: 'Колбэк при переключении. Передаёт boolean.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Недоступен для взаимодействия.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Только просмотр, без смены значения.',
  },
  {
    name: 'isRequired',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Обязателен в форме.',
  },
  {
    name: 'isInvalid',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Невалидное состояние (aria-invalid + data-invalid).',
  },
  {
    name: 'id',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'id корня. Связка с label через htmlFor.',
  },
  {
    name: 'name',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'name для формы. По умолчанию равен id.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Checkbox.Indicator.',
  },
];

export const PageCheckboxApiIndicatorConstants: ApiItem[] = [
  {
    name: 'keepMounted',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'true',
    description: 'Оставлять индикатор в DOM при снятии галочки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на индикатор.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Иконка галочки, например Lucide Check.',
  },
];
