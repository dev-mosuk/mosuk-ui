import type { ApiItem } from '@/shared/app/components/Api';

export const PageKeyboardApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'kbd')",
    defaultValue: "'kbd'",
    description: 'Тег или компонент корня Keyboard.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент, который задаёт as.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary'",
    defaultValue: "'primary'",
    description: 'Визуальный стиль поверхности. Enum: Keyboard.ENUMS.Variant.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description: 'Инлайн-стили корня.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы корня.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Keyboard.Symbol и Keyboard.Key.',
  },
];

export const PageKeyboardApiSymbolConstants: ApiItem[] = [
  {
    name: 'keyValue',
    typeSummary: 'union',
    type: 'Keyboard.SymbolName',
    description:
      'Имя символа: command, shift, ctrl, option, enter, delete, escape, tab и др.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'abbr')",
    defaultValue: "'abbr'",
    description: 'Тег символа. По умолчанию abbr с title.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент символа.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы символа.',
  },
];

export const PageKeyboardApiKeyConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'span')",
    defaultValue: "'span'",
    description: 'Тег текстовой клавиши.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент клавиши.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст или иконка клавиши, например K.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы клавиши.',
  },
];
