import type { ApiItem } from '@/shared/app/components/Api';

export const PageColorSwatchApiConstants: ApiItem[] = [
  {
    name: 'color',
    typeSummary: 'Color',
    type: 'Color',
    description: 'Отображаемый цвет.',
  },
  {
    name: 'size',
    typeSummary: 'union',
    type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
    defaultValue: "'md'",
    description: 'Размер swatch.',
  },
  {
    name: 'shape',
    typeSummary: 'union',
    type: "'circle' | 'square'",
    defaultValue: "'circle'",
    description: 'Форма swatch.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы.',
  },
  {
    name: 'style',
    typeSummary: 'union',
    type: 'CSSProperties | function',
    description:
      'Мержится после --color-swatch-current, которую задаёт kit из color.',
  },
];