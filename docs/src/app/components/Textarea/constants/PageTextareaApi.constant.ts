import type { ApiItem } from '@/shared/app/components/Api';

export const PageTextareaApiConstants: ApiItem[] = [
  {
    name: 'as',
    typeSummary: 'union',
    type: "ElementType (default 'textarea')",
    defaultValue: "'textarea'",
    description:
      'Тег или компонент корневого элемента. При isAutoSize игнорируется - рендер идёт через react-textarea-autosize.',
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
      'Базовый размер в шагах spacing (n × 0.25rem). Пишется в --input-size.',
  },
  {
    name: 'variant',
    typeSummary: 'union',
    type: "'primary' | 'secondary' | 'outline' | 'ghost'",
    defaultValue: "'primary'",
    description:
      'Визуальный стиль: primary - заливка, secondary - мягкая поверхность, outline - обводка, ghost - без заливки.',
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
    name: 'minRows',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Минимум строк при isAutoSize.',
  },
  {
    name: 'maxRows',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Максимум строк при isAutoSize.',
  },
  {
    name: 'rows',
    typeSummary: 'number',
    type: 'number | undefined',
    description: 'Нативная высота в строках (без isAutoSize).',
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
    name: 'isAutoSize',
    typeSummary: 'boolean',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Автовысота по содержимому через react-textarea-autosize. При true as игнорируется.',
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
];
