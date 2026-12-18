import type { ApiItem } from '@/shared/app/components/Api';

export const PageInputOtpApiConstants: ApiItem[] = [
  {
    name: 'length',
    typeSummary: 'number',
    type: 'number',
    description: 'Число ячеек. Должно совпадать с количеством InputOtp.Input.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '9',
    description: 'Размер ячеек. Прокидывается в каждый InputOtp.Input.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    defaultValue: "'primary'",
    description: 'Variant ячеек, если не задан на InputOtp.Input.',
  },
  {
    name: 'value',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Контролируемое значение OTP.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Начальное значение для неконтролируемого поля.',
  },
  {
    name: 'onValueChange',
    typeSummary: 'function',
    type: '(value: string, eventDetails) => void',
    description: 'Вызывается при смене значения.',
  },
  {
    name: 'onValueComplete',
    typeSummary: 'function',
    type: '(value: string, eventDetails) => void',
    description: 'Вызывается, когда заполнены все ячейки.',
  },
  {
    name: 'validationType',
    typeSummary: 'union',
    type: "'numeric' | 'alpha' | 'alphanumeric' | 'none'",
    description: 'Какие символы принимает поле.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает все ячейки.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Только чтение.',
  },
  {
    name: 'isRequired',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Помечает поле обязательным.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на корень группы.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Ячейки InputOtp.Input.',
  },
  {
    name: 'InputOtp.Input',
    typeSummary: 'compound',
    type: 'Input.Props',
    description:
      'Ячейка на базе Input. Можно задать isDanger, variant, size поверх root.',
  },
];
