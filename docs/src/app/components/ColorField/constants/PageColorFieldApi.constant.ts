import type { ApiItem } from '@/shared/app/components/Api';

export const PageColorFieldApiRootConstants: ApiItem[] = [
  {
    name: 'isFullWidth',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Растягивает поле на ширину контейнера.',
  },
  {
    name: 'value',
    typeSummary: 'Color',
    type: 'Color | undefined',
    description: 'Контролируемое значение цвета.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'Color',
    type: 'Color | undefined',
    description: 'Начальное значение без контроля снаружи.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(value: Color) => void',
    description: 'Колбэк при изменении значения.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Отключает ввод.',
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
    description: 'Дополнительные классы на корень ColorField.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно ColorField.Group со слотами.',
  },
];

export const PageColorFieldApiGroupConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary'",
    defaultValue: "'secondary'",
    description: 'Визуальный вариант обводки группы.',
  },
  {
    name: 'isFullWidth',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Растягивает группу на 100% ширины.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Group.',
  },
];

export const PageColorFieldApiInputConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на input.',
  },
];

export const PageColorFieldApiPrefixConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно ColorSwatch или иконка.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на prefix.',
  },
];

export const PageColorFieldApiSuffixConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Суффикс (единицы, символ).',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на suffix.',
  },
];