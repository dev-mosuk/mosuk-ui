import type { ApiItem } from '@/shared/app/components/Api';

export const PageImageApiRootConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'div')",
    defaultValue: "'div'",
    description: 'Тег или компонент корня. Стили Image сохраняются.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number | undefined',
    description:
      'Размер в шагах spacing (n × 0.25rem). Пишется в --image-size и data-size. Без значения - 100%.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'transparent'",
    defaultValue: "'primary'",
    description: 'Поверхность Image. По умолчанию primary.',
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
    name: 'isLoading',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description:
      'Принудительное состояние загрузки. Держит Image.Loader и скрывает Image.View.',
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
    description: 'Обычно Image.Loader, Image.View и Image.Fallback.',
  },
];

export const PageImageApiViewConstants: ApiItem[] = [
  {
    name: 'src',
    typeSummary: 'string',
    type: 'string | null',
    description:
      'URL изображения. Пока грузится — Loader; при ошибке или null — Fallback / фон.',
  },
  {
    name: 'alt',
    typeSummary: 'string',
    type: 'string | undefined',
    defaultValue: "''",
    description: 'Текст для скринридера.',
  },
  {
    name: 'loading',
    typeSummary: 'union',
    type: "'lazy' | 'eager' | undefined",
    defaultValue: "'lazy'",
    description: 'Нативная загрузка img.',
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
    description: 'Колбек ошибки загрузки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на View.',
  },
];

export const PageImageApiLoaderConstants: ApiItem[] = [
  {
    name: 'exiting',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    defaultValue: 'false',
    description:
      'Инжектируется корнем при reveal — dots dissolve поверх static View.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Loader canvas.',
  },
];

export const PageImageApiFallbackConstants: ApiItem[] = [
  {
    name: 'delayMs',
    typeSummary: 'number',
    type: 'number | undefined',
    description:
      'Задержка перед показом Fallback — меньше мигания, пока грузится View.',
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
    description: 'Иконка, текст или другой запасной контент.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на Fallback.',
  },
];
