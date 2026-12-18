import type { ApiItem } from '@/shared/app/components/Api';

export const PageCodeApiConstants: ApiItem[] = [
  {
    name: 'code',
    typeSummary: 'string',
    type: 'string',
    description: 'Исходный текст для подсветки. Обязательный prop.',
  },
  {
    name: 'language',
    typeSummary: 'string',
    type: 'string',
    defaultValue: "'text'",
    description:
      'Язык Prism (tsx, css, bash, json и др.). Передаётся в react-syntax-highlighter.',
  },
  {
    name: 'syntax',
    typeSummary: 'object',
    type: "SyntaxHighlighterProps['style']",
    description:
      'Кастомная тема Prism. Если не задан - oneLight / oneDark из ThemeProvider.',
  },
  {
    name: 'isLineNumbers',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'true',
    description: 'Показывает номера строк слева от кода.',
  },
  {
    name: 'isInlineLineNumbers',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Номера строк внутри строк кода (prop highlighter).',
  },
  {
    name: 'isInlineStyles',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Включает инлайн-стили Prism вместо классов.',
  },
  {
    name: 'isWrapLines',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Оборачивает каждую строку в span для кастомных стилей строк.',
  },
  {
    name: 'isWrapLongLines',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Переносит длинные строки вместо горизонтального скролла.',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description:
      'Инлайн-стили на pre. Мержатся с прозрачным background по умолчанию.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень highlighter.',
  },
];
