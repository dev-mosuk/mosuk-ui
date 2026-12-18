import type { ApiItem } from '@/shared/app/components/Api';

export const PageNavigationMenuApiRootConstants: ApiItem[] = [
  {
    name: 'keepMounted',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Оставлять портал обзора смонтированным после закрытия.',
  },
  {
    name: 'container',
    typeSummary: 'union',
    type: 'Portal container | undefined',
    description: 'Контейнер портала Overview.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'List, Overview и Backdrop.',
  },
];

export const PageNavigationMenuApiListConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'ul\')',
    defaultValue: '\'ul\'',
    description: 'Тег списка.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'NavigationMenu.Item.',
  },
];

export const PageNavigationMenuApiItemConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'li\')',
    defaultValue: '\'li\'',
    description: 'Тег пункта.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Open и Content или Link.',
  },
];

export const PageNavigationMenuApiOpenConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'button\')',
    defaultValue: '\'button\'',
    description: 'Тег триггера.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Блокирует открытие панели.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись и NavigationMenu.Icon.',
  },
];

export const PageNavigationMenuApiPopupConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'nav\')',
    defaultValue: '\'nav\'',
    description: 'Тег панели.',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: '\'primary\' | \'secondary\' | \'tertiary\'',
    defaultValue: '\'primary\'',
    description: 'Визуальный стиль панели.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Viewport и Arrow.',
  },
];

export const PageNavigationMenuApiLinkConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'a\')',
    defaultValue: '\'a\'',
    description: 'Тег ссылки.',
  },
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Текущий пункт.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Подпись ссылки.',
  },
];
