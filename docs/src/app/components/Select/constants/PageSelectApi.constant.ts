import type { ApiItem } from '@/shared/app/components/Api';

export const PageSelectApiRootConstants: ApiItem[] = [
  {
    name: 'mode',
    typeSummary: 'enum',
    type: "'select' | 'search'",
    defaultValue: "'select'",
    description:
      'Select.ENUMS.Mode. search - editable query, фильтр ListBox, clear query при закрытии.',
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
    description: 'Плейсхолдер Select.Input, пока ничего не выбрано.',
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
    description: 'Контролируемый query (mode=search).',
  },
  {
    name: 'defaultQuery',
    typeSummary: 'string',
    type: 'string',
    defaultValue: "''",
    description: 'Начальный query в uncontrolled (mode=search).',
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
    description: 'Блокирует Open и Input.',
  },
  {
    name: 'isMultiple',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'true - ListBox Multiple, попап не закрывается после выбора.',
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
    description: 'Колбек смены query (mode=search).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Select.Open и Select.Overview.',
  },
];

export const PageSelectApiOpenConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'enum',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    description: 'Вариант InputGroup внутри триггера.',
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
    description: 'Классы на Popover.Open (обёртка триггера).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Select.Input; можно Prefix/Postfix InputGroup.',
  },
];

export const PageSelectApiInputConstants: ApiItem[] = [
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Переопределяет placeholder корня.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Локально отключает поле; иначе берётся с корня.',
  },
  {
    name: '…',
    typeSummary: 'Input.Props',
    type: 'Input.Props без value / defaultValue / readOnly / isReadOnly',
    description:
      'mode=select - isReadOnly + labels; mode=search - editable query при open. Триггер передаёт isFocused={isOpen}.',
  },
];

export const PageSelectApiOverviewConstants: ApiItem[] = [
  {
    name: 'sideOffset',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description: 'Отступ попапа от триггера.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Select.Overview.Popup.',
  },
  {
    name: '…',
    typeSummary: 'Popover.Overview.Props',
    type: 'Popover.Overview.Props без children',
    description: 'Пропсы позиционирования (placement, className и т.д.).',
  },
];

export const PageSelectApiOverviewPopupConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на панели попапа.',
  },
  {
    name: 'empty',
    typeSummary: 'node',
    type: 'ReactNode | undefined',
    description: 'Слот пустого списка (обычно с mode=search).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Обычно ListBox - mode/selected/onSelectChange (и matches при search) подставляются автоматически.',
  },
  {
    name: '…',
    typeSummary: 'Popover.Overview.Popup.Props',
    type: 'Popover.Overview.Popup.Props без children',
    description: 'Пропсы панели (initialFocus, finalFocus и т.д.).',
  },
];

export const PageSelectApiUseSelectConstants: ApiItem[] = [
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
    name: 'mode',
    typeSummary: 'enum',
    type: "'select' | 'search'",
    description: 'Текущий режим Select.',
  },
  {
    name: 'isMultiple',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'Мультивыбор включён.',
  },
  {
    name: 'query',
    typeSummary: 'string',
    type: 'string',
    description: 'Текущий текст фильтра (mode=search).',
  },
  {
    name: 'onQueryChange',
    typeSummary: 'function',
    type: '(query: string) => void',
    description: 'Смена query.',
  },
  {
    name: 'clear',
    typeSummary: 'function',
    type: '() => void',
    description: 'Очистить выбор.',
  },
  {
    name: 'close',
    typeSummary: 'function',
    type: '() => void',
    description: 'Закрыть список.',
  },
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'Открыт ли Popover.',
  },
];
