# Accordion

Импорт: `@mosuk/ui/components/Accordion`

```tsx
import { Accordion } from '@mosuk/ui/components/Accordion';
```

Legacy (deprecated): `@mosuk/ui/components/accordion` — тот же API, предпочитайте PascalCase.

## Когда использовать

- FAQ, спецификации товара, настройки с несколькими группами полей.
- Когда нужно сжать длинный контент без перехода на другую страницу.
- Когда важны клавиатура (стрелки, Home/End) и семантика раскрывающихся секций из Base UI.

Не подменяйте Accordion табами (`Tabs`) или произвольными `details/summary`, если нужны варианты фона панели, fade-маска `isShadow` и единый вид с kit.

## Anatomy

Составные части — только из `index.ts`:

```tsx
import { Accordion } from '@mosuk/ui/components/Accordion';

<Accordion>
  <Accordion.Item value="…">
    <Accordion.Header>{/* trigger */}</Accordion.Header>
    <Accordion.Content>{/* panel */}</Accordion.Content>
  </Accordion.Item>
</Accordion>
```

| Часть | Назначение |
| --- | --- |
| `Accordion` | Корень (`Accordion.Root`), controlled/uncontrolled `value`. |
| `Accordion.Item` | Секция с уникальным `value`. |
| `Accordion.Header` | Обёртка + кнопка-триггер (`Accordion.Trigger`). |
| `Accordion.Content` | Панель (`Accordion.Panel`), `variant`, `isShadow`. |

## Usage

```tsx
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Accordion } from '@mosuk/ui/components/Accordion';

export default function ProductDetails() {
  return (
    <Accordion defaultValue={['description']} className={classNames('w-full')}>
      <Accordion.Item value="description" className={classNames('py-4')}>
        <Accordion.Header>
          <span>Описание</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow variant="secondary">
          <p>Текст описания.</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
```

Контролируемый режим: `value` + `onValueChange`. Несколько открытых секций: `multiple`.

## Examples

### Один открытый по умолчанию

```tsx
<Accordion defaultValue={['shipping']}>
  <Accordion.Item value="shipping">
    <Accordion.Header>Доставка</Accordion.Header>
    <Accordion.Content>…</Accordion.Content>
  </Accordion.Item>
</Accordion>
```

### Несколько секций (`multiple`)

```tsx
<Accordion multiple defaultValue={['a', 'b']}>
  <Accordion.Item value="a">…</Accordion.Item>
  <Accordion.Item value="b">…</Accordion.Item>
</Accordion>
```

### Отключённая секция

```tsx
<Accordion.Item value="locked" isDisabled>
  <Accordion.Header>Недоступно</Accordion.Header>
  <Accordion.Content>…</Accordion.Content>
</Accordion.Item>
```

### Вариант фона и тень при скролле панели

```tsx
<Accordion.Content variant="tertiary" isShadow className={classNames('pt-2')}>
  <p>Длинный текст внутри панели.</p>
</Accordion.Content>
```

Допустимые `variant`: `primary` | `secondary` | `tertiary` (`Accordion.Content.ENUMS.Variant`).

## Styling

### Публичные props (внешний вид)

| Prop | Где | Эффект |
| --- | --- | --- |
| `variant` | `Accordion.Content` | Фон панели через `data-variant` и kit CSS. |
| `isShadow` | `Accordion.Content` | Fade сверху/снизу при height-transition. |
| `className` | любая часть | Только layout/отступы потребителя; цвета фона панели — через `variant`, не через CSS variables. |
| `multiple`, `orientation` | `Accordion` | Поведение, не палитра. |

### data-* (kit выставляет)

| Атрибут | Элемент | Когда |
| --- | --- | --- |
| `data-variant` | `Accordion.Content` | Значение prop `variant`. |
| `data-shadow="true"` | `Accordion.Content` | `isShadow` включён. |
| `data-shadow-active="true"` | `Accordion.Content` | Идёт transition высоты панели. |
| `data-panel-open` | триггер в `Header` | Base UI: панель открыта (иконка rotate). |
| `data-starting-style` / `data-ending-style` | панель | Анимация закрытия (height → 0). |

### CSS-переменные (`--accordion-*`) — только kit

Потребитель **не** задаёт их через `style` на родителе. Публичный API стилизации панели — `variant` и `isShadow`.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--accordion-header-color` | `:root` / `[data-theme='dark']` в `styles.module.css` | Цвет текста триггера. |
| `--accordion-header-color-hover` | тема | Hover триггера. |
| `--accordion-header-muted` | тема | Цвет иконки в триггере. |
| `--accordion-content-color` | тема | Цвет текста панели. |
| `--accordion-content-bg` | тема + `data-variant` на `Content` | Фон панели; переключается `variant`. |
| `--accordion-content-shadow-size` | `.content` в module CSS | Высота fade-полос при `isShadow` (40px). |
| `--accordion-content-variant` | utilities `accordion-content-variant-*` | Внутренняя метка варианта (не override снаружи). |
| `--accordion-panel-height` | Base UI Accordion | Высота открытой панели (runtime). |

Утилиты Tailwind kit (опционально, редко): `accordion-content-variant-primary` и т.д. — дублируют prop `variant`, не заменяют его на произвольных узлах.

### className

- Корень / `Item`: `gap`, `py-*`, `w-full`, границы между секциями.
- `Header`: не перекрашивайте триггер в обход токенов — используйте типографику в children.
- `Content`: отступы контента (`pt-*`, `px-*`); фон — только `variant`.

## API

### Accordion

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `value` | `any[]` | — | Controlled открытые `Item.value`. |
| `defaultValue` | `any[]` | — | Uncontrolled начальное состояние. |
| `onValueChange` | function | — | Смена набора открытых панелей. |
| `multiple` | `boolean` | `false` | Несколько открытых Item. |
| `isDisabled` | `boolean` | `false` | Весь аккордеон недоступен. |
| `keepMounted` | `boolean` | `false` | Панели в DOM при закрытии. |
| `hiddenUntilFound` | `boolean` | `false` | find-in-page раскрывает панель. |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Roving focus стрелками. |
| `className` | `string` | — | Классы корня. |
| `children` | `ReactNode` | — | `Accordion.Item`. |

### Accordion.Item

| Prop | Тип | Описание |
| --- | --- | --- |
| `value` | `any` | Идентификатор секции. |
| `isDisabled` | `boolean` | Отключить секцию. |
| `className` | `string` | Классы item. |
| `children` | `ReactNode` | Header + Content. |

### Accordion.Header

| Prop | Тип | Описание |
| --- | --- | --- |
| `className` | `string` | Классы на trigger. |
| `nativeButton` | `boolean` | Base UI `Trigger.nativeButton`. |
| `children` | `ReactNode` | Заголовок и иконка. |

### Accordion.Content

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'tertiary'` | `'primary'` | Фон панели. |
| `isShadow` | `boolean` | `false` | Fade при анимации высоты. |
| `className` | `string` | — | Классы панели. |
| `children` | `ReactNode` | — | Содержимое. |

## Accessibility

- Триггер — нативная кнопка (или `nativeButton` по согласованию с дизайном); заголовок секции — видимый текст в `Header`.
- Иконку состояния помечайте `aria-hidden`.
- Не убирайте фокус-стили глобально: kit сбрасывает outline только там, где Base UI управляет фокусом внутри группы.
- `orientation` влияет на стрелки клавиатуры между триггерами.
- `isDisabled` / `Item.isDisabled` — недоступны для активации и roving focus.

## Anti-patterns

### Плохо: CSS variables на родителе

```tsx
<div style={{ ['--accordion-content-bg' as string]: '#eee' } as React.CSSProperties}>
  <Accordion>
    <Accordion.Item value="x">
      <Accordion.Header>Заголовок</Accordion.Header>
      <Accordion.Content>Фон не гарантирован — переменные kit-owned.</Accordion.Content>
    </Accordion.Item>
  </Accordion>
</div>
```

### Хорошо: публичные props части Content

```tsx
<Accordion.Item value="x">
  <Accordion.Header>Заголовок</Accordion.Header>
  <Accordion.Content variant="secondary" isShadow>
    Фон и маска задаёт kit через variant / isShadow.
  </Accordion.Content>
</Accordion.Item>
```

### Плохо: выдуманные `--accordion-item-*`

Переменных `--accordion-item-*` в kit **нет**. Не изобретайте их в приложении.

### Хорошо

- `variant` / `isShadow` на `Accordion.Content`.
- `className` только для layout.
- Для отключения — `isDisabled`, не HTML `disabled` на корне.

### Плохо: один `div` вместо compound

### Хорошо: полное дерево Item → Header + Content из Anatomy.