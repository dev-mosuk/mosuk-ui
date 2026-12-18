import type { ApiItem } from '@/shared/app/components/Api';

export const PageBadgeApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'span\')',
    defaultValue: '\'span\'',
    description: 'Тег или компонент якоря.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы. Корень уже relative.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись и Badge.Dot.',
  },
];

export const PageBadgeApiDotConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'span\')',
    defaultValue: '\'span\'',
    description: 'Тег точки.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '4',
    description: 'Размер точки в шагах spacing.',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: '\'primary\' | \'secondary\' | \'outline\' | \'ghost\'',
    defaultValue: '\'primary\'',
    description: 'Визуальный стиль точки.',
  },
  {
    name: 'press',
    typeSummary: 'enum',
    type: '\'none\' | \'scale\' | false',
    defaultValue: '\'none\'',
    description: 'Отклик точки. false эквивалентен none.',
  },
  {
    name: 'placement',
    typeSummary: 'enum',
    type: '\'top-right\' | \'top-left\' | \'bottom-right\' | \'bottom-left\'',
    defaultValue: '\'top-right\'',
    description: 'Угол относительно Badge.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Необязательное содержимое точки, например счетчик.',
  },
];
