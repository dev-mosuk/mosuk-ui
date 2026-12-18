import type { ApiItem } from '@/shared/app/components/Api';

export const PageInputGroupApiConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    description:
      'Variant для вложенного Input. Можно переопределить на самом поле.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '9',
    description:
      'Размер группы и поля. Пишется в --input-size, прокидывается в Input.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает вложенное поле. Можно переопределить на Input.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень группы.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Input вместе с InputGroup.Prefix и InputGroup.Postfix.',
  },
  {
    name: 'InputGroup.Prefix',
    typeSummary: 'compound',
    type: 'span',
    description:
      'Слот слева: текст, иконка или контрол. Ширина измеряется и добавляется к padding поля.',
  },
  {
    name: 'InputGroup.Postfix',
    typeSummary: 'compound',
    type: 'span',
    description:
      'Слот справа. Внутри button и a кликабельны; остальной слот фокусирует поле.',
  },
];
