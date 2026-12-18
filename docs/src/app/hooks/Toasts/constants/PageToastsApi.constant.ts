import type { ApiItem } from '@/shared/app/components/Api';

export const PageToastsApiReturnConstants: ApiItem[] = [
  {
    name: 'manager',
    typeSummary: 'object',
    type: 'ReturnType<typeof Toast.createToastManager> | null',
    description:
      'Менеджер очереди Base UI Toast. Создаётся в ToastsProvider и тот же экземпляр отдаётся toastsService.',
  },
  {
    name: 'toast',
    typeSummary: 'object',
    type: 'ToastsApi',
    description:
      'API постановки тостов: default, accent, success, warning, danger, custom, close.',
  },
];

export const PageToastsApiOptionsConstants: ApiItem[] = [
  {
    name: 'subject',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Заголовок. Можно передать первым аргументом метода.',
  },
  {
    name: 'comment',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подзаголовок / описание.',
  },
  {
    name: 'icon',
    typeSummary: 'node',
    type: 'ReactNode | undefined',
    description:
      'Иконка как ReactNode, например <CircleCheck strokeWidth={2} />. Без prop - иконка по типу (default/accent/success/warning/danger).',
  },
  {
    name: 'action',
    typeSummary: 'object',
    type: 'ToastAction | undefined',
    description:
      '{ children, className, onPress, variant } - кнопка в Toast.Item.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Визуальный вариант. ToastsService.ENUMS.Variant.',
  },
];
