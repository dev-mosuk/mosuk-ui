import type { ApiItem } from '@/shared/app/components/Api';

export const PageButtonGroupApiRootConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    description:
      'Variant для дочерних Button. Можно переопределить на отдельной кнопке.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description:
      'Размер группы в шагах spacing. Клонируется детям, если у Button нет своего size.',
  },
  {
    name: 'isDetached',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Detached-капсула с padding и отдельным radius у кнопок; иначе слитая полоса.',
  },
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Направление группы: в ряд или колонкой.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Клонирует isDisabled всем дочерним Button без своего isDisabled.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень группы.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Button и опционально ButtonGroup.Separator между ними.',
  },
];

export const PageButtonGroupApiSeparatorConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Опциональные классы разделителя.',
  },
  {
    name: '…HTMLAttributes',
    typeSummary: 'props',
    type: 'HTMLAttributes<HTMLSpanElement>',
    description: 'Атрибуты span, кроме className и children.',
  },
];