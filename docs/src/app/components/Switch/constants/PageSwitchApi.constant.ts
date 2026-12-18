import type { ApiItem } from '@/shared/app/components/Api';

export const PageSwitchApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    defaultValue: '5',
    description: 'Высота в spacing-единицах. Ширина = size × 1.8.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline'",
    defaultValue: "'primary'",
    description:
      'Внешний вид track: primary заметнее, tertiary мягче, outline - обводка.',
  },
  {
    name: 'defaultSelected',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Начальное состояние для uncontrolled.',
  },
  {
    name: 'isSelected',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое состояние. Вместе с onChange.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(isSelected: boolean) => void',
    description: 'Колбэк при переключении. Передаёт boolean, не DOM event.',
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
    description: 'Обычно Switch.Thumb.',
  },
];

export const PageSwitchApiThumbConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на ползунок.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Опциональный контент внутри Thumb - иконки и т.п.',
  },
];
