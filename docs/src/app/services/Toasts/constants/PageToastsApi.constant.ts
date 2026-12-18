import type { ApiItem } from '@/shared/app/components/Api';

export const PageToastsApiMethodsConstants: ApiItem[] = [
  {
    name: 'default / accent / success / warning / danger',
    typeSummary: 'function',
    type: '(subject: ReactNode, options?: ToastOptions) => string | undefined',
    description:
      'Ставит тост указанного типа. Overload: (options: ToastOptions).',
  },
  {
    name: 'custom',
    typeSummary: 'function',
    type: '(content: ReactNode) => string | undefined',
    description:
      'Кастомный тост. Обычно <Toast>…</Toast>; список провайдера клонирует и подставляет toast.',
  },
  {
    name: 'close',
    typeSummary: 'function',
    type: '(id?: string) => void',
    description: 'Закрывает тост по id или текущий.',
  },
  {
    name: 'manager',
    typeSummary: 'function',
    type: '(manager: ReturnType<typeof Toast.createToastManager> | null) => void',
    description:
      'Регистрирует менеджер. Вызывает ToastsProvider при монтировании.',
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
      'Иконка как ReactNode, например <CircleCheck strokeWidth={2} />. Без prop - иконка по типу. ToastsService.ENUMS.Type.',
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
