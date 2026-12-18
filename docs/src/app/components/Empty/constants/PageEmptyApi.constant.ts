import type { ApiItem } from '@/shared/app/components/Api';

export const PageEmptyApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'section')",
    defaultValue: "'section'",
    description: 'Тег или компонент корня (через Card). Стили Empty сохраняются.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    defaultValue: "'tertiary'",
    description: 'Поверхность Card. По умолчанию tertiary.',
  },
  {
    name: 'press',
    typeSummary: 'union',
    type: "'none' | 'scale' | 'highlight' | 'ripple' | false",
    defaultValue: "'none'",
    description:
      'Отклик при нажатии. false эквивалентен none. ripple пишет --press-x / --press-y.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description: 'Декоративная анимация поверхности. shimmer - бегущий блик.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Отключённое состояние: opacity и pointer-events. На as=button ставит disabled.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы. Высота по умолчанию задана в kit.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Обычно Empty.Icon, Subject, Comment и Button.',
  },
];

export const PageEmptyApiIconConstants: ApiItem[] = [
  {
    name: 'children',
    typeSummary: 'element',
    type: 'ReactElement<SVGAttributes>',
    description: 'Единственный SVG-ребёнок. Клонируется без wrapper DOM.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы, мержатся на SVG.',
  },
];

export const PageEmptyApiSubjectConstants: ApiItem[] = [
  {
    name: 'type',
    typeSummary: 'union',
    type: 'Typography type',
    defaultValue: "'h5'",
    description: 'Тип Typography. По умолчанию h5.',
  },
  {
    name: 'color',
    typeSummary: 'union',
    type: 'Typography color',
    defaultValue: "'primary'",
    description: 'Цвет Typography. По умолчанию primary.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'p')",
    defaultValue: "'p'",
    description: 'Тег Typography.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Заголовок пустого состояния.',
  },
];

export const PageEmptyApiCommentConstants: ApiItem[] = [
  {
    name: 'type',
    typeSummary: 'union',
    type: 'Typography type',
    defaultValue: "'p3'",
    description: 'Тип Typography. По умолчанию p3.',
  },
  {
    name: 'color',
    typeSummary: 'union',
    type: 'Typography color',
    defaultValue: "'tertiary'",
    description: 'Цвет Typography. По умолчанию tertiary.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'p')",
    defaultValue: "'p'",
    description: 'Тег Typography.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Описание под заголовком.',
  },
];

export const PageEmptyApiButtonConstants: ApiItem[] = [
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description: 'Размер Button.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: 'Button variant',
    defaultValue: "'primary'",
    description: 'Вариант Button. Несколько Empty.Button = несколько CTA.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Текст или иконка кнопки.',
  },
];
