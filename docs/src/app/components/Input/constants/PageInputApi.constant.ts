import type { ApiItem } from '@/shared/app/components/Api';

export const PageInputApiConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'input')",
    defaultValue: "'input'",
    description:
      'Тег или компонент, в который рендерится Input. Стили поля сохраняются.',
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
    defaultValue: '9',
    description:
      'Высота поля в шагах spacing (n × 0.25rem). Пишется в --input-size.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    defaultValue: "'primary'",
    description:
      'Визуальный стиль: primary - заливка primary, secondary - мягкая поверхность, outline - обводка, ghost - без заливки и отступов.',
  },
  {
    name: 'animation',
    typeSummary: 'union',
    type: "'none' | 'shimmer'",
    defaultValue: "'none'",
    description: 'Декоративная анимация. shimmer - бегущий блик по полю.',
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
    name: 'isDisabled',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Отключает поле: ставит disabled и снижает прозрачность.',
  },
  {
    name: 'isReadOnly',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Только чтение: ставит readOnly. Визуально как disabled, без отправки изменений.',
  },
  {
    name: 'isRequired',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Помечает поле обязательным: ставит required.',
  },
  {
    name: 'isDanger',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Состояние ошибки: aria-invalid и data-danger. Сообщение об ошибке - через Fieldset.Hint.',
  },
  {
    name: 'isActive',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description: 'Визуальное active-состояние (data-active).',
  },
  {
    name: 'isFocused',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Визуальное focus-состояние (data-focused). Select/MultiSelect передают isFocused={isOpen}.',
  },
  {
    name: 'type',
    typeSummary: 'string',
    type: 'HTMLInputTypeAttribute',
    defaultValue: "'text'",
    description:
      'Нативный type поля: text, password, email, number, tel и другие значения input.',
  },
  {
    name: 'placeholder',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Подсказка в пустом поле.',
  },
  {
    name: 'value',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Контролируемое значение поля.',
  },
  {
    name: 'defaultValue',
    typeSummary: 'string',
    type: 'string | undefined',
    description: 'Начальное значение для неконтролируемого поля.',
  },
  {
    name: 'onChange',
    typeSummary: 'function',
    type: '(event: ChangeEvent) => void',
    description: 'Обработчик смены значения.',
  },
  {
    name: 'name',
    typeSummary: 'string',
    type: 'string | undefined',
    description:
      'Имя для формы. Если не задано - берётся из id (или из useId).',
  },
  {
    name: 'style',
    typeSummary: 'object',
    type: 'CSSProperties',
    description:
      'Инлайн-стили. Мержатся с --input-size. Можно переопределить CSS-переменные поля.',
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
    name: 'onFocus',
    typeSummary: 'function',
    type: 'FocusEventHandler<any>',
    description: 'Обработчик focus; kit снимает iOS zoom lock после touch-focus.',
  },
  {
    name: 'onBlur',
    typeSummary: 'function',
    type: 'FocusEventHandler<any>',
    description: 'Обработчик blur; сбрасывает iOS zoom lock.',
  },
];
