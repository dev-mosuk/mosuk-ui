import type { ApiItem } from '@/shared/app/components/Api';

export const PageChatApiRootConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на корень чата (оболочка Viewport + Composer).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Viewport и Composer.',
  },
];

export const PageChatApiViewportConstants: ApiItem[] = [
  {
    name: 'hasMore',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Есть ли более старые сообщения для подгрузки сверху.',
  },
  {
    name: 'isLoading',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Идёт загрузка - onLoadMore не вызывается повторно.',
  },
  {
    name: 'onLoadMore',
    typeSummary: 'function',
    type: '() => void | Promise<void>',
    description: 'Колбек при прокрутке к верху (scrollTop <= 64).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Separator и Message.',
  },
];

export const PageChatApiSeparatorConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись разделителя, например дата.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы.',
  },
];

export const PageChatApiMessageConstants: ApiItem[] = [
  {
    name: 'side',
    typeSummary: 'union',
    type: "'start' | 'end'",
    defaultValue: "'start'",
    description: 'Сторона пузыря: start слева, end справа.',
  },
  {
    name: 'time',
    typeSummary: 'node',
    type: 'ReactNode | undefined',
    description: 'Время в подвале сообщения.',
  },
  {
    name: 'status',
    typeSummary: 'union',
    type: "'send' | 'read' | null",
    defaultValue: 'null',
    description:
      'Статус доставки. Chat.Viewport.Message.ENUMS.Status (Send / Read).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст и слоты Avatar / Image / File.',
  },
];

export const PageChatApiAvatarConstants: ApiItem[] = [
  {
    name: 'src',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'URL аватара.',
  },
  {
    name: 'alt',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Альтернативный текст.',
  },
  {
    name: 'fallback',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Текст fallback, если нет src.',
  },
];

export const PageChatApiImageConstants: ApiItem[] = [
  {
    name: 'src',
    typeSummary: 'string',
    type: 'string',
    description: 'URL изображения (обязателен).',
  },
  {
    name: 'alt',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Альтернативный текст.',
  },
];

export const PageChatApiFileConstants: ApiItem[] = [
  {
    name: 'name',
    typeSummary: 'string',
    type: 'string',
    description: 'Имя файла.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Размер в байтах (форматируется в подписи).',
  },
  {
    name: 'href',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Если задан - рендер как ссылка с download, иначе button.',
  },
];

export const PageChatApiComposerConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'union',
    type: 'Chat.Composer.Document | undefined',
    description: 'Контролируемый документ: сегменты text и chip.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'union',
    type: 'Chat.Composer.Document | undefined',
    description: 'Начальный документ в uncontrolled-режиме.',
  },
  {
    name: 'onValueChange',
    typeSummary: 'function',
    type: '(value: Chat.Composer.Document) => void',
    description: 'Колбек смены документа.',
  },
  {
    name: 'onSubmit',
    typeSummary: 'function',
    type: '(value: Chat.Composer.Document) => void',
    description: 'Отправка (Enter или Submit).',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Блокирует Composer и слоты.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Input и Submit.',
  },
];

export const PageChatApiComposerIconConstants: ApiItem[] = [
  {
    name: '…',
    typeSummary: 'Button.Props',
    type: 'Button.Props',
    description:
      'Кнопка отправки. По умолчанию format=icon, size=7. Пока идёт ответ - stop.',
  },
];

export const PageChatApiComposerTextareaConstants: ApiItem[] = [
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Плейсхолдер поля.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Локально отключает поле; иначе с Composer.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Поле только для чтения.',
  },
  {
    name: 'renderChip',
    typeSummary: 'function',
    type: '(segment: Chat.Composer.ChipSegment) => ReactNode',
    description: 'Рендер chip-сегмента. Иначе берётся с Composer.',
  },
];
