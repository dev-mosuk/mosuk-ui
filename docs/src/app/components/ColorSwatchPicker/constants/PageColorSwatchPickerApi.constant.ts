import type { ApiItem } from '@/shared/app/components/Api';

export const PageColorSwatchPickerApiRootConstants: ApiItem[] = [
  {
    name: 'layout',
    typeSummary: 'union',
    type: "'grid' | 'stack'",
    defaultValue: "'grid'",
    description: 'Раскладка элементов.',
  },
  {
    name: 'size',
    typeSummary: 'union',
    type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
    defaultValue: "'md'",
    description: 'Размер swatch в picker.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'circle' | 'square'",
    defaultValue: "'circle'",
    description: 'Форма swatch.',
  },
  {
    name: 'value',
    typeSummary: 'Color',
    type: 'Color | undefined',
    description: 'Контролируемое значение.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'Color',
    type: 'Color | undefined',
    description: 'Начальное значение.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(value: Color) => void',
    description: 'Колбэк при выборе цвета.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень.',
  },
];

export const PageColorSwatchPickerApiItemConstants: ApiItem[] = [
  {
    name: 'color',
    typeSummary: 'Color',
    type: 'Color',
    description: 'Цвет элемента.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Item.',
  },
];

export const PageColorSwatchPickerApiIndicatorConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'union',
    type: 'ReactNode | ((props: ColorSwatchPickerItemRenderProps) => ReactNode)',
    description: 'Иконка или разметка выбранного состояния.',
  },
];