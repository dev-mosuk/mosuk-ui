import type { ApiItem } from '@/shared/app/components/Api';

export const PageButtonApiConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'button')",
    defaultValue: "'button'",
    description:
      'Тег или компонент, в который рендерится Button. Стили кнопки сохраняются.',
  },
  {
    name: 'ref',
    typeSummary: 'ref',
    type: 'Ref<any>',
    description: 'Реф на DOM-элемент, который задаёт as.',
  },
  {
    name: 'size',
    typeSummary: 'number',
    type: 'number',
    defaultValue: '8',
    description:
      'Высота кнопки в шагах spacing (n × 0.25rem). Пишется в --button-size и data-size.',
  },
  {
    name: 'format',
    typeSummary: 'union',
    type: "'button' | 'icon'",
    defaultValue: "'button'",
    description:
      'Форма: button - обычная кнопка, icon - квадрат 1×1 без padding-inline для иконок.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost'",
    defaultValue: "'primary'",
    description:
      'Визуальный стиль: primary - заливка primary, secondary / tertiary - мягкие поверхности, outline - обводка, ghost - без заливки.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description:
      'Декоративная анимация. shimmer - бегущий блик. Не активен при isLoading.',
  },
  {
    name: 'press',
    typeSummary: 'union',
    type: "'none' | 'scale' | 'highlight' | 'ripple' | false",
    defaultValue: "'none'",
    description:
      'Отклик при нажатии. false эквивалентен none. ripple пишет координаты в --press-x / --press-y.',
  },
  {
    name: 'type',
    typeSummary: 'union',
    type: "'button' | 'submit' | 'reset'",
    defaultValue: "'button'",
    description:
      'Нативный type, только когда as="button". Для других as не передаётся.',
  },
  {
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Отключает взаимодействие. На button ставит disabled, иначе aria-disabled.',
  },
  {
    name: 'isLoading',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Состояние загрузки: блокирует клик и ставит data-loading для стилей.',
  },
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Визуальное active-состояние (data-active).',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description:
      'Инлайн-стили. Мержатся с --button-size. Можно переопределить CSS-переменные кнопки.',
  },
  {
    name: 'className',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Дополнительные классы поверх пропов.',
  },
  {
    name: 'onPointerDown',
    typeSummary: 'function',
    type: 'PointerEventHandler<any>',
    description:
      'Обработчик pointerdown. Для ripple вызывается после записи координат нажатия.',
  },
  {
    name: 'children',
    typeSummary: 'node',
    type: 'ReactNode',
    description: 'Содержимое кнопки: текст, иконка или оба.',
  },
];
