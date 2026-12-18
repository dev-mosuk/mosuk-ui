import type { ApiItem } from '@/shared/app/components/Api';

export const PageMultiSelectApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '9',
    description: 'Размер на корне (контекст). Поле визуально задаёт Open.size.',
  },
  {
    name: 'keepMounted',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Оставить Popover в DOM после закрытия.',
  },
  {
    name: 'container',
    typeSummary: 'union',
    type: 'Popover container',
    description: 'Контейнер портала Popover.',
  },
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Плейсхолдер MultiSelect.Input.',
  },
  {
    name: 'selected',
    typeSummary: 'string[]',
    type: 'string[] | undefined',
    description: 'Контролируемые id выбранных пунктов.',
  },
  {
    name: 'defaultSelected',
    typeSummary: 'string[]',
    type: 'string[]',
    defaultValue: '[]',
    description: 'Начальный выбор в uncontrolled-режиме.',
  },
  {
    name: 'query',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Контролируемый текст фильтра в Input.',
  },
  {
    name: 'defaultQuery',
    typeSummary: 'string',
    type: 'string',
    defaultValue: "''",
    description: 'Начальный query в uncontrolled-режиме.',
  },
  {
    name: 'defaultOpen',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Начальное открытие в uncontrolled-режиме.',
  },
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое открытие Popover.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Блокирует Open, Input и Chips.',
  },
  {
    name: 'onOpenChange',
    typeSummary: 'function',
    type: '(isOpen: boolean) => void',
    description: 'Колбек смены открытости.',
  },
  {
    name: 'onSelectChange',
    typeSummary: 'function',
    type: '(selected: string[]) => void',
    description: 'Колбек смены выбора.',
  },
  {
    name: 'onQueryChange',
    typeSummary: 'function',
    type: '(query: string) => void',
    description: 'Колбек смены query. При закрытии query сбрасывается.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Open, Chips и Overview.',
  },
];

export const PageMultiSelectApiOpenConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'enum',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    description: 'Вариант InputGroup внутри поля.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '9',
    description: 'Размер InputGroup / Input.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на обёртку поля (as зафиксирован как div).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно MultiSelect.Input и опционально Prefix / Postfix.',
  },
];

export const PageMultiSelectApiInputConstants: ApiItem[] = [
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Локальный плейсхолдер; иначе берётся с корня.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Дополнительно блокирует Input (OR с корнем).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description:
      'Классы на Input. value и defaultValue задаёт MultiSelect. Триггер передаёт isFocused={isOpen}.',
  },
];

export const PageMultiSelectApiChipsConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на контейнер chips.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Список MultiSelect.Chips.Chip.',
  },
];

export const PageMultiSelectApiChipConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'string',
    type: 'string',
    description: 'Id выбранного пункта. Клик удаляет его из selected.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '5',
    description: 'Размер Button-chip.',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: 'Button variant',
    defaultValue: "'secondary'",
    description: 'Вариант Button.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись chip, обычно labels[id] из useMultiSelect.',
  },
];

export const PageMultiSelectApiOverviewConstants: ApiItem[] = [
  {
    name: 'sideOffset',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description: 'Отступ списка от поля.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно MultiSelect.Overview.Popup.',
  },
  {
    name: '…',
    typeSummary: 'Popover.Overview.Props',
    type: 'Popover.Overview.Props без children',
    description: 'Пропсы позиционирования (placement, className и т.д.).',
  },
];

export const PageMultiSelectApiOverviewPopupConstants: ApiItem[] =
  [
    {
      name: 'className',
      typeSummary: 'string',
      type: 'string | undefined',
      description: 'Классы на панели попапа.',
    },
    {
      name: 'children',
      typeSummary: 'node',
      type: 'ReactNode',
      description:
        'Обычно ListBox - mode multiple и filter связываются автоматически.',
    },
    {
      name: '…',
      typeSummary: 'Popover.Overview.Popup.Props',
      type: 'Popover.Overview.Popup.Props без children',
      description: 'Пропсы панели (initialFocus, finalFocus и т.д.).',
    },
  ];

export const PageMultiSelectApiUseMultiSelectConstants: ApiItem[] =
  [
    {
      name: 'selected',
      typeSummary: 'string[]',
      type: 'string[]',
      description: 'Текущие выбранные id.',
    },
    {
      name: 'labels',
      typeSummary: 'object',
      type: 'Record<string, string>',
      description: 'Подписи пунктов из ListBox (id -> textValue).',
    },
    {
      name: 'removeSelected',
      typeSummary: 'function',
      type: '(id: string) => void',
      description: 'Удалить один id из выбора.',
    },
    {
      name: 'clear',
      typeSummary: 'function',
      type: '() => void',
      description: 'Очистить весь выбор.',
    },
    {
      name: 'query',
      typeSummary: 'string',
      type: 'string',
      description: 'Текущий текст фильтра.',
    },
    {
      name: 'close',
      typeSummary: 'function',
      type: '() => void',
      description: 'Закрыть список.',
    },
  ];
