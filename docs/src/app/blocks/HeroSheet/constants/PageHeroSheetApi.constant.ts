import type { ApiItem } from '@/shared/app/components/Api';

export const PageHeroSheetApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'div\')',
    defaultValue: '\'div\'',
    description: 'Тег корня.',
  },
  {
    name: 'direction',
    typeSummary: 'enum',
    type: '\'top\' | \'left\' | \'right\' | \'bottom\'',
    defaultValue: '\'bottom\'',
    description: 'Ось, вдоль которой Sheet наезжает на Hero. left и right скроллят сам корень.',
  },
  {
    name: 'variant',
    typeSummary: 'enum',
    type: '\'primary\' | \'secondary\' | \'tertiary\'',
    defaultValue: '\'primary\'',
    description: 'Визуальный стиль Sheet.',
  },
  {
    name: 'mode',
    typeSummary: 'enum',
    type: '\'default\' | \'free\'',
    defaultValue: '\'default\'',
    description: 'default снапит по порогам. free оставляет текущий progress.',
  },
  {
    name: 'openThreshold',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '0.3',
    description: 'Доля пути, после которой default открывает Sheet.',
  },
  {
    name: 'closeThreshold',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '0.2',
    description: 'Доля пути, ниже которой default закрывает Sheet.',
  },
  {
    name: 'progress',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Контролируемый прогресс от 0 до 1.',
  },
  {
    name: 'isOpen',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Контролируемое открытие.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает скролл и жест ручки.',
  },
  {
    name: 'onOpenChange',
    typeSummary: 'function',
    type: '(isOpen: boolean) => void',
    description: 'Колбек после смены открытого состояния.',
  },
  {
    name: 'onProgressChange',
    typeSummary: 'function',
    type: '(progress: number) => void',
    description: 'Колбек при изменении прогресса.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Hero и Sheet.',
  },
];

export const PageHeroSheetApiHeroConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'div\')',
    defaultValue: '\'div\'',
    description: 'Тег hero.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент hero и Backdrop.',
  },
];

export const PageHeroSheetApiSheetConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'div\')',
    defaultValue: '\'div\'',
    description: 'Тег панели.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Handle и содержимое панели.',
  },
];

export const PageHeroSheetApiHandleConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: 'ElementType (default \'div\')',
    defaultValue: '\'div\'',
    description: 'Тег ручки.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Необязательная замена стандартной ручки.',
  },
];
