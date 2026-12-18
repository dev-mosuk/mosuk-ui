import type { ApiItem } from '@/shared/app/components/Api';

export const PageAvatarApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент корня. Стили аватара сохраняются.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '10',
    description:
      'Размер в шагах spacing (n × 0.25rem). Пишется в --avatar-size и data-size.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    defaultValue: "'secondary'",
    description: 'Поверхность аватара. По умолчанию secondary.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description: 'Декоративная анимация. shimmer - бегущий блик.',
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
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description:
      'Отключённое состояние. На as=button ставит disabled, иначе aria-disabled.',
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
    description: 'Обычно Avatar.View и Avatar.Fallback.',
  },
];

export const PageAvatarApiViewConstants: ApiItem[] = [
  {
    name: 'src',
    typeSummary: 'string',
    type: 'string | null | undefined',
    description:
      'URL изображения. Пока грузится или при ошибке показывается Fallback.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'img')",
    defaultValue: "'img'",
    description: 'Тег или компонент картинки.',
  },
  {
    name: 'onLoad',
    typeSummary: 'function',
    type: '(event: SyntheticEvent) => void',
    description: 'Колбек успешной загрузки.',
  },
  {
    name: 'onError',
    typeSummary: 'function',
    type: '(event: SyntheticEvent) => void',
    description: 'Колбек ошибки загрузки - тогда виден Fallback.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на View.',
  },
];

export const PageAvatarApiFallbackConstants: ApiItem[] = [
  {
    name: 'delayMs',
    typeSummary: 'number',
    type: 'number | undefined',
    description:
      'Задержка перед показом Fallback - меньше мигания, пока грузится View.',
  },
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'span')",
    defaultValue: "'span'",
    description: 'Тег или компонент fallback.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Инициалы, иконка или другой запасной контент.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Fallback.',
  },
];
