import type { ApiItem } from '@/shared/app/components/Api';

export const PageContainerSizeApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'enum',
    type: "'13xs' | '12xs' | … | '7xl'",
    description:
      'Текущий контейнерный брейкпоинт. Enum: useContainerSize.ENUMS.Size.',
  },
  {
    name: 'is13xs … is7xl',
    typeSummary: 'boolean',
    type: 'boolean',
    description:
      'Флаги минимальной ширины: true, если ширина элемента >= порога брейкпоинта.',
  },
];

export const PageContainerSizeApiParamsConstants: ApiItem[] = [
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'RefObject<Element | null>',
    description: 'Реф на измеряемый элемент. Обязательный аргумент хука.',
  },
];
