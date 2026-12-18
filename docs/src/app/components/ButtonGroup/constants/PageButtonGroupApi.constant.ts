import type { ApiItem } from '@/shared/app/components/Api';

export const PageButtonGroupApiConstants: ApiItem[] = [
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    description:
      'Variant для всех дочерних Button. Можно переопределить на отдельной кнопке.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description:
      'Размер группы. Дочерним Button клонируется size - 1 (например size=8 → кнопки size=7).',
  },
  {
    name: 'orientation',
    typeSummary: 'union',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: 'Направление группы: в ряд или колонкой.',
  },
  {
    name: 'isDetached',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description:
      'Если true - кнопки с собственным radius внутри оболочки; иначе слитая полоса.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Отключает все дочерние Button. Можно переопределить на отдельной кнопке.',
  },
  {
    name: 'ButtonGroup.Separator',
    typeSummary: 'compound',
    type: 'span',
    description:
      'Разделитель между кнопками. Ставьте соседом между Button, не внутрь кнопки.',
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
