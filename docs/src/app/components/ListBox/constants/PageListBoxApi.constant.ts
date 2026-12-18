import type { ApiItem } from '@/shared/app/components/Api';

export const PageListBoxApiRootConstants: ApiItem[] = [
  {
    name: 'mode',
    typeSummary: 'union',
    type: "'single' | 'multiple'",
    defaultValue: "'single'",
    description: 'Режим выбора. ListBox.ENUMS.Mode.',
  },
  {
    name: 'selected',
    typeSummary: 'array',
    type: 'string[] | undefined',
    description: 'Контролируемые выбранные id.',
  },
  {
    name: 'defaultSelected',
    typeSummary: 'array',
    type: 'string[] | undefined',
    description: 'Начальные выбранные id без контроля снаружи.',
  },
  {
    name: 'onSelectChange',
    typeSummary: 'function',
    type: '(selected: string[]) => void',
    description: 'Колбэк при смене выбора.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    defaultValue: "'primary'",
    description: 'Внешний вид пунктов. ListBox.ENUMS.Variant.',
  },
  {
    name: 'onAction',
    typeSummary: 'function',
    type: '(id: string) => void',
    description: 'Колбэк при активации item.',
  },
  {
    name: 'matches',
    typeSummary: 'function',
    type: '(item: { id: string; textValue: string }) => boolean',
    description: 'Фильтр видимости items.',
  },
  {
    name: 'empty',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент, если items есть, но все отфильтрованы.',
  },
  {
    name: 'onItemRegister',
    typeSummary: 'function',
    type: '(item: { id: string; textValue: string }) => void',
    description: 'Колбэк при регистрации item в списке.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'ListBox.Item.',
  },
];

export const PageListBoxApiItemConstants: ApiItem[] = [
  {
    name: 'id',
    typeSummary: 'string',
    type: 'string',
    description: 'Уникальный id пункта (обязателен).',
  },
  {
    name: 'textValue',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Текст для a11y и typeahead. Без prop - из children.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Отключает пункт.',
  },
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description:
      'Визуальное active-состояние (data-active). Независимо от selected.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на item.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент пункта и ListBox.Item.Indicator.',
  },
];

export const PageListBoxApiIndicatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на indicator.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Кастомная иконка. Без children - Check по умолчанию.',
  },
];
