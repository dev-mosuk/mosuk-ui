import type { ApiItem } from '@/shared/app/components/Api';

export const PageLinkApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'a\')',
    defaultValue: '\'a\'',
    description: 'Тег или компонент ссылки. Для Next.js передайте as={NextLink}.',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: '\'primary\' | \'secondary\' | \'tertiary\' | \'red\' | \'green\' | \'blue\' | \'orange\' | \'yellow\'',
    defaultValue: '\'primary\'',
    description: 'Цвет текста.',
  },
  {
    name: 'underline',
    typeSummary: 'enum',
    type: '\'none\' | \'hover\' | \'always\'',
    defaultValue: '\'hover\'',
    description: 'Когда показывать подчеркивание.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Снимает переход: aria-disabled и tabIndex=-1.',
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
    description: 'Текст и Link.Icon.',
  },
];

export const PageLinkApiIconConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'span\')',
    defaultValue: '\'span\'',
    description: 'Тег слота иконки.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Иконка. Если не передана, kit рисует SquareArrowOutUpRight.',
  },
];
