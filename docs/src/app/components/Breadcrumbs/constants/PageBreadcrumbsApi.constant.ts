import type { ApiItem } from '@/shared/app/components/Api';

export const PageBreadcrumbsApiConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '6',
    description: 'Размер шагов и разделителей. Прокидывается в Button и Icon.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    defaultValue: "'ghost'",
    description:
      'Variant нетекущих шагов. Текущий (последний Button) без своего variant получает tertiary.',
  },
  {
    name: 'aria-label',
    typeSummary: 'string',
    type: 'string',
    defaultValue: "'Breadcrumb'",
    description: 'Подпись для nav.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень nav.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description:
      'Чередование Breadcrumbs.Button и Breadcrumbs.Icon как прямые дети.',
  },
  {
    name: 'Breadcrumbs.Button',
    typeSummary: 'compound',
    type: 'Button.Props',
    description:
      'Шаг пути. По умолчанию as=span, variant=ghost, press=none. Для ссылки: as={Link} и href.',
  },
  {
    name: 'Breadcrumbs.Icon',
    typeSummary: 'compound',
    type: 'Button.Props',
    description:
      'Разделитель между шагами. По умолчанию as=figure, format=icon. Дети - иконка lucide.',
  },
];
