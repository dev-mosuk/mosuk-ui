import type { ApiItem } from '@/shared/app/components/Api';

export const PageResizableApiRootConstants: ApiItem[] = [
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Направление группы панелей.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Блокирует ресайз. Мапится на disabled Group.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы корня Group.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Panel и Handle.',
  },
];

export const PageResizableApiPanelConstants: ApiItem[] = [
  {
    name: 'defaultSize',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Начальный размер панели в процентах или единицах Group.',
  },
  {
    name: 'minSize',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Минимальный размер панели.',
  },
  {
    name: 'maxSize',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Максимальный размер панели.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает панель. Мапится на disabled Panel.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы панели.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое панели.',
  },
];

export const PageResizableApiHandleConstants: ApiItem[] = [
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает ручку. Мапится на disabled Separator.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы ручки.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Опциональный контент внутри ручки.',
  },
];

export const PageResizableApiHooksConstants: ApiItem[] = [
  {
    name: 'useGroupRef',
    typeSummary: 'hook',
    type: 'из react-resizable-panels',
    description: 'Реф группы панелей. Реэкспорт из @mosuk/ui/layout/resizable.',
  },
  {
    name: 'usePanelRef',
    typeSummary: 'hook',
    type: 'из react-resizable-panels',
    description: 'Реф панели. Реэкспорт из @mosuk/ui/layout/resizable.',
  },
];
