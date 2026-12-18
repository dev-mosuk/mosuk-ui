import type { ApiItem } from '@/shared/app/components/Api';

export const PageSpecificationsApiRootConstants: ApiItem[] = [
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
    description: 'Обычно Specifications.Item.',
  },
];

export const PageSpecificationsApiItemConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на нативный dl.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Term, Separator и Value одной пары.',
  },
];

export const PageSpecificationsApiTermConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на dt.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст термина.',
  },
];

export const PageSpecificationsApiSeparatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description:
      'Классы на span-лидер. Цвет точек через currentColor / --specifications-dots.',
  },
  {
    name: 'aria-hidden',
    typeSummary: 'boolean',
    type: 'true',
    defaultValue: 'true',
    description: 'Всегда скрыт от скринридера.',
  },
];

export const PageSpecificationsApiValueConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы на dd.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст значения.',
  },
];
