import type { ApiItem } from '@/shared/app/components/Api';

export const PageColorSliderApiRootConstants: ApiItem[] = [
  {
    name: 'channel',
    typeSummary: 'union',
    type: "'hue' | 'saturation' | 'lightness' | 'brightness' | 'red' | 'green' | 'blue' | 'alpha'",
    description:
      'Канал шкалы. Набор допустимых значений зависит от colorSpace.',
  },
  {
    name: 'colorSpace',
    typeSummary: 'union',
    type: "'hsl' | 'hsb' | 'rgb' | ColorSpace",
    description:
      'Пространство цвета. Если не задано - выводится из channel и контекста.',
  },
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Направление слайдера.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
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
    description: 'Output, Track с Thumb.',
  },
];

export const PageColorSliderApiOutputConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на output значения канала.',
  },
];

export const PageColorSliderApiTrackConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на track.',
  },
  {
    name: 'style',
    typeSummary: 'union',
    type: 'CSSProperties | function',
    description:
      'Мержится после --track-start-color и --track-end-color, которые задаёт kit.',
  },
];

export const PageColorSliderApiThumbConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на thumb.',
  },
];