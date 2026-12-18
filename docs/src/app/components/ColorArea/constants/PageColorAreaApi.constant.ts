import type { ApiItem } from '@/shared/app/components/Api';

export const PageColorAreaApiRootConstants: ApiItem[] = [
  {
    name: 'isShowDots',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Показывает точечную сетку поверх градиента.',
  },
  {
    name: 'colorSpace',
    typeSummary: 'union',
    type: "'rgb' | 'hsl' | 'hsb'",
    description: 'Цветовое пространство каналов xChannel и yChannel.',
  },
  {
    name: 'xChannel',
    typeSummary: 'union',
    type: 'ColorChannel',
    description: 'Канал по горизонтали.',
  },
  {
    name: 'yChannel',
    typeSummary: 'union',
    type: 'ColorChannel',
    description: 'Канал по вертикали.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Отключает перетаскивание thumb.',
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
    description: 'Обычно ColorArea.Thumb.',
  },
];

export const PageColorAreaApiThumbConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на thumb.',
  },
  {
    name: 'style',
    typeSummary: 'union',
    type: 'CSSProperties | function',
    description:
      'Мержится после --color-area-thumb-color, которую задаёт kit из RAC.',
  },
];