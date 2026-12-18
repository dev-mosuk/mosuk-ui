import type { ApiItem } from '@/shared/app/components/Api';

export const PageTextEditorApiRootConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary'",
    defaultValue: "'primary'",
    description: 'Визуальный вариант. Enum: TextEditor.ENUMS.Variant.',
  },
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string',
    defaultValue: "'Start writing...'",
    description: 'Плейсхолдер пустого редактора.',
  },
  {
    name: 'value',
    typeSummary: 'object',
    type: 'JSONContent',
    description: 'Controlled значение TipTap JSONContent.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'object',
    type: 'JSONContent',
    description: 'Начальное значение в uncontrolled режиме.',
  },
  {
    name: 'maxLength',
    typeSummary: 'number',
    type: 'number',
    description: 'Лимит символов CharacterCount.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает редактирование и тулбар.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Только чтение без disabled-стиля.',
  },
  {
    name: 'extensions',
    typeSummary: 'array',
    type: 'Extensions',
    description: 'Дополнительные TipTap extensions.',
  },
  {
    name: 'editorOptions',
    typeSummary: 'object',
    type: 'Partial<EditorOptions>',
    description: 'Опции useEditor поверх дефолтов kit.',
  },
  {
    name: 'onValueChange',
    typeSummary: 'function',
    type: '(value: JSONContent, details: ValueChangeDetails) => void',
    description:
      'details: html, text, isEmpty, characters, words.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Toolbar и Content.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корня.',
  },
];

export const PageTextEditorApiContentConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы области EditorContent.',
  },
];

export const PageTextEditorApiToolbarConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы тулбара.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Группы и кнопки команд.',
  },
];

export const PageTextEditorApiToolbarGroupConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы группы кнопок.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Кнопки и селекты группы.',
  },
];

export const PageTextEditorApiToggleButtonConstants: ApiItem[] = [
  {
    name: 'command',
    typeSummary: 'union',
    type: "'bold' | 'italic' | 'underline' | 'strike' | 'code' | 'blockquote' | 'bulletList' | 'orderedList' | 'codeBlock' | 'heading-1' | 'heading-2' | 'heading-3' | 'highlight' | 'superscript' | 'subscript'",
    description: 'Toggle-команда форматирования.',
  },
  {
    name: 'tooltip',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подсказка кнопки.',
  },
  {
    name: 'aria-label',
    typeSummary: 'string',
    type: 'string',
    description: 'Доступное имя. Иначе дефолтный label команды.',
  },
];

export const PageTextEditorApiActionButtonConstants: ApiItem[] = [
  {
    name: 'action',
    typeSummary: 'union',
    type: "'undo' | 'redo' | 'clearFormatting'",
    description: 'Действие без toggle-состояния.',
  },
  {
    name: 'tooltip',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подсказка кнопки.',
  },
];

export const PageTextEditorApiCommandButtonConstants: ApiItem[] = [
  {
    name: 'onCommand',
    typeSummary: 'function',
    type: '(editor: Editor) => void | boolean',
    description: 'Произвольная команда TipTap.',
  },
  {
    name: 'isActive',
    typeSummary: 'union',
    type: 'boolean | ((editor: Editor) => boolean)',
    description: 'Активное состояние кнопки.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'union',
    type: 'boolean | ((editor: Editor) => boolean)',
    description: 'Блокировка кнопки.',
  },
];

export const PageTextEditorApiAlignButtonConstants: ApiItem[] = [
  {
    name: 'align',
    typeSummary: 'union',
    type: "'alignLeft' | 'alignCenter' | 'alignRight' | 'alignJustify'",
    description: 'Выравнивание абзаца.',
  },
  {
    name: 'tooltip',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подсказка кнопки.',
  },
];

export const PageTextEditorApiHeadingSelectConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    description: 'Размер триггера Select в шагах spacing.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы селекта заголовка.',
  },
];

export const PageTextEditorApiLinkPopoverConstants: ApiItem[] = [
  {
    name: 'tooltip',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подсказка кнопки ссылки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы popover.',
  },
];

export const PageTextEditorApiHooksConstants: ApiItem[] = [
  {
    name: 'useTextEditor',
    typeSummary: 'hook',
    type: '() => { editor, isDisabled, isReadOnly, maxLength }',
    description: 'Контекст редактора внутри TextEditor.',
  },
  {
    name: 'useTextEditorState',
    typeSummary: 'hook',
    type: '<T>(selector: (editor: Editor) => T) => T',
    description: 'Подписка на состояние TipTap editor.',
  },
];
