import type { ApiItem } from '@/shared/app/components/Api';

export const PageAccordionApiRootConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'array',
    type: 'any[] | undefined',
    description: 'Контролируемый набор открытых Item.value.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'array',
    type: 'any[] | undefined',
    description: 'Начальный набор открытых панелей (uncontrolled).',
  },
  {
    name: 'onValueChange',
    typeSummary: 'function',
    type: '(value: any[], eventDetails) => void',
    description: 'Колбек смены открытых панелей.',
  },
  {
    name: 'multiple',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Разрешает открыть несколько Item одновременно.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Отключает весь Accordion.',
  },
  {
    name: 'keepMounted',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Оставить панели в DOM при закрытии.',
  },
  {
    name: 'hiddenUntilFound',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description: 'Поиск по странице раскрывает панель (перекрывает keepMounted).',
  },
  {
    name: 'orientation',
    typeSummary: 'enum',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'vertical'",
    description: 'Ориентация для roving focus стрелками.',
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
    description: 'Обычно Accordion.Item.',
  },
];

export const PageAccordionApiItemConstants: ApiItem[] = [
  {
    name: 'value',
    typeSummary: 'any',
    type: 'any',
    description: 'Идентификатор секции. Попадает в value корня.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Отключает эту секцию.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на Item.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Accordion.Header и Accordion.Content.',
  },
];

export const PageAccordionApiHeaderConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на Trigger внутри Header.',
  },
  {
    name: 'nativeButton',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Проп Base UI Trigger.nativeButton.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Заголовок и иконка (например ChevronRight).',
  },
];

export const PageAccordionApiContentConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'enum',
    type: "'primary' | 'secondary' | 'tertiary'",
    defaultValue: "'primary'",
    description: 'Фон панели. Accordion.Content.ENUMS.Variant.',
  },
  {
    name: 'isShadow',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Fade-маска по краям панели при height-transition.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на Panel.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое панели.',
  },
];
