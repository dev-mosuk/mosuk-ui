import type { ApiItem } from '@/shared/app/components/Api';

export const PageScreenSizeApiRootConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'enum',
    type: '\'2xs\' | \'xs\' | \'sm\' | \'md\' | \'lg\' | \'xl\' | \'2xl\'',
    description: 'Текущий брейкпоинт. Enum: useScreenSize.ENUMS.Size.',
  },
  {
    name: 'isMobile',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'true, пока ширина меньше sm (640).',
  },
  {
    name: 'isTablet',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'true от sm включительно и до lg.',
  },
  {
    name: 'isDesktop',
    typeSummary: 'boolean',
    type: 'boolean',
    description: 'true от lg (1024) и шире.',
  },
];
