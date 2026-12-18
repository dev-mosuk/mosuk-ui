import type { ApiItem } from '@/shared/app/components/Api';

export const PageToastApiRootConstants: ApiItem[] = [
  {
    name: 'toast',
    typeSummary: 'object',
    type: "Toast.Root.Props['toast'] | undefined",
    description:
      'Объект тоста из менеджера Base UI. Без него Toast возвращает null. В custom список провайдера подставляет toast через cloneElement.',
  },
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Контролируемое открытие. Base UI open не публичный prop (open?: never).',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Отключает тост. Base UI disabled не публичный prop (disabled?: never).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое тоста. Для закрытия кладут Toast.Close.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
];

export const PageToastApiCloseConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType',
    defaultValue: "'button'",
    description:
      'Тег или компонент. Через as={Button} доступны variant, size и стили Button.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает кнопку закрытия.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на кнопку закрытия.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст или иконка кнопки.',
  },
];

export const PageToastApiItemConstants: ApiItem[] = [
  {
    name: 'toast',
    typeSummary: 'object',
    type: 'ToastItemToast',
    description:
      'Запись очереди: type, title (subject), description (comment), data.icon, data.action, data.variant. Рендерит провайдер.',
  },
];
