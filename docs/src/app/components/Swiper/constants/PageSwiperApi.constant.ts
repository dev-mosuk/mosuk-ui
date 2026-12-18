import type { ApiItem } from '@/shared/app/components/Api';

export const PageSwiperApiRootConstants: ApiItem[] = [
  {
    name: 'modules',
    typeSummary: 'array',
    type: 'SwiperModule[]',
    defaultValue: '[]',
    description: 'Модули из swiper/modules. По умолчанию пустой массив.',
  },
  {
    name: 'overflow',
    typeSummary: 'enum',
    type: "'hidden' | 'visible'",
    defaultValue: "'hidden'",
    description:
      'Обрезка слайдов. visible пишет data-overflow и показывает соседние слайды.',
  },
  {
    name: 'resetInactiveTimeout',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '200',
    description: 'Пауза в мс перед сбросом неактивного слайда, если isResetInactive.',
  },
  {
    name: 'isResetInactive',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Возвращает карусель к стартовому слайду после простоя.',
  },
  {
    name: 'onSwiper',
    typeSummary: 'function',
    type: '(swiper) => void',
    description: 'Колбэк после инициализации инстанса Swiper.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы на корень (mosuk-swiper).',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Slide, Hover, Navigation, Prev, Next.',
  },
  {
    name: '...rest',
    typeSummary: 'object',
    type: 'SwiperProps (swiper/react)',
    description: 'Остальные props пробрасываются в swiper/react Swiper.',
  },
];

export const PageSwiperApiSlideConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы поверх mosuk-swiper-slide.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Контент слайда.',
  },
];

export const PageSwiperApiHoverConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы зоны hover. Скрывается при ≤1 слайде.',
  },
];

export const PageSwiperApiNavigationConstants: ApiItem[] = [
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Классы контейнера точек. Скрывается при ≤1 слайде.',
  },
];

export const PageSwiperApiNavigationDotConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'button')",
    defaultValue: "'button'",
    description: 'Тег или компонент точки.',
  },
  {
    name: 'index',
    typeSummary: 'number',
    type: 'number',
    description: 'Индекс слайда для slideTo.',
  },
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Активная точка.',
  },
];

export const PageSwiperApiPrevNextConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'button')",
    defaultValue: "'button'",
    description: 'Тег или компонент, например Button.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean | undefined',
    description: 'Принудительно disabled. На краях lock автоматически.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'По умолчанию Lucide chevron.',
  },
];
