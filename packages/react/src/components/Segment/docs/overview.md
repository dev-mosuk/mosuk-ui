# Segment

Сегментированный control с залитым треком и скользящим indicator: выбор способа доставки, периода, фильтра. API зеркален `Toggle`, визуал — «капсула» с фоном `segment-bg`.

Импорт: `import { Segment } from '@mosuk/ui/components/Segment';`  
Legacy (deprecated): `@mosuk/ui/components/segment`.

## Когда использовать

- 2–5 опций в одной капсуле с тенью indicator (primary/secondary/outline/ghost).
- Нужен `Segment.Separator` между группами значений в одном треке.
- Controlled `value` / `onChange` как у radio-group, но с анимацией indicator.

Для плоского toolbar без трека — `Toggle`. Для слитых icon-кнопок — `ButtonGroup`.

## Anatomy

```tsx
<Segment>
  <Segment.Button value={…} />
  <Segment.Separator />
  <Segment.Indicator />
</Segment>
```

## Usage

```tsx
'use client';

import { Store, Truck } from 'lucide-react';
import { Segment } from '@mosuk/ui/components/Segment';
import { useState } from 'react';

export default function DeliveryMethod() {
  const [method, setMethod] = useState('pickup');

  return (
    <Segment value={method} onChange={setMethod} variant="secondary">
      <Segment.Button value="pickup">
        <Store strokeWidth={1.5} />
        Самовывоз
      </Segment.Button>
      <Segment.Button value="delivery">
        <Truck strokeWidth={1.5} />
        Доставка
      </Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```

## Examples

### Ghost на прозрачном фоне

```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function GhostSegment() {
  return (
    <Segment variant="ghost" defaultValue="d">
      <Segment.Button value="d">День</Segment.Button>
      <Segment.Button value="w">Неделя</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```

### Разделитель между парами кнопок

```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function WithSeparator() {
  return (
    <Segment defaultValue="a" variant="primary">
      <Segment.Button value="a">A</Segment.Button>
      <Segment.Button value="b">B</Segment.Button>
      <Segment.Separator />
      <Segment.Button value="c">C</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```

### Вертикальный segment

```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function VerticalSegment() {
  return (
    <Segment orientation="vertical" defaultValue="1" variant="outline">
      <Segment.Button value="1">Первый</Segment.Button>
      <Segment.Button value="2">Второй</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```

### Размер трека

```tsx
import { Segment } from '@mosuk/ui/components/Segment';

export function LargeSegment() {
  return (
    <Segment size={9} defaultValue="x">
      <Segment.Button value="x">XL</Segment.Button>
      <Segment.Button value="y">XXL</Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```

## Styling

### Props вместо самодельных классов

`variant` и `size` на `Segment` задают трек и высоту кнопок. Не подменяйте `segment-bg` кастомным `background` на wrapper.

### data-*

| Узел | Атрибуты |
| --- | --- |
| `Segment` | `data-variant`, `data-size`, `data-orientation` |
| `Segment.Button` | `Button` data-* + tab selection |
| `Segment.Indicator` | рендерится как `Button` с layout vars |

### CSS variables

Из `Segment/styles/styles.module.css` и `utilities.css`:

| Переменная | Где объявлена | Кто задаёт |
| --- | --- | --- |
| `--segment-padding` | module | kit CSS |
| `--segment-radius` | module | kit CSS |
| `--segment-bg` | module / variant | kit CSS |
| `--segment-color` | module | kit CSS |
| `--segment-border` | module | kit CSS |
| `--segment-active-color` | module | kit CSS |
| `--segment-indicator-bg` | module | kit CSS |
| `--segment-indicator-shadow` | module | kit CSS |
| `--segment-indicator-radius` | module | kit CSS |
| `--segment-orientation` | utilities | `@utility segment-orientation-*` |
| `--segment-variant` | utilities | `@utility segment-variant-*` |
| `--button-size-prop` | `.segment` | prop `size` на корне |
| `--button-size` | module | контекст / utilities |
| `--indicator-inset` | module (indicator layout) | kit CSS от активной вкладки |
| `--active-tab-left` | module | `Segment.Indicator` inline style |
| `--active-tab-top` | module | Indicator |
| `--active-tab-width` | module | Indicator |
| `--active-tab-height` | module | Indicator |
| `--button-bg` | indicator rules | kit переопределяет для подложки |
| `--button-bg-hover` | indicator rules | kit |
| `--button-radius` | indicator / buttons | kit |
| `--button-border` | indicator rules | kit |
| `--button-border-hover` | indicator rules | kit |

### className

Корень: `w-fit`, max-width для scroll. `Segment.Separator` — только kit класс, без children.

## API

### Segment

| Prop | Тип |
| --- | --- |
| `as` | `C` (default `'div'`) |
| `ref` | `Ref<any>` |
| `size` | `number` (default `8`) |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` (default `'primary'`) |
| `orientation` | `'horizontal' \| 'vertical'` (default `'horizontal'`) |
| `activateOnFocus` | `boolean \| undefined` |
| `loopFocus` | `boolean \| undefined` |
| `value` | `any \| null` |
| `defaultValue` | `any \| null` |
| `onChange` | `(value: any) => void` |
| `className` | `string` |
| `style` | `CSSProperties` |
| `onClickCapture` | `MouseEventHandler<any>` |
| `children` | `ReactNode` |

### Segment.Button

| Prop | Тип |
| --- | --- |
| `value` | `any` (обязательный) |
| … | `Button.Props<C>` |

### Segment.Indicator

| Prop | Тип |
| --- | --- |
| … | `Button.Props<C>` (default `as='figure'`) |

Indicator позиционируется как `Button` с прозрачным текстом; геометрия через `--active-tab-*`.

### Segment.Separator

| Prop | Тип |
| --- | --- |
| `className` | `string` |
| … | `HTMLAttributes<HTMLSpanElement>` кроме `className`, `children` |

## Accessibility

- Base UI Tabs: keyboard navigation между `Segment.Button`.
- `Segment.Separator` — визуальный разделитель, не tab stop.
- Indicator — декоративная подложка поверх `Button`.

## Anti-patterns

### Bad

```tsx
<section style={{ ['--segment-bg' as string]: 'black' }}>
  <Segment defaultValue="a">
    <Segment.Button value="a">A</Segment.Button>
    <Segment.Indicator />
  </Segment>
</section>
```

### Good

```tsx
<Segment variant="primary" defaultValue="a">
  <Segment.Button value="a">A</Segment.Button>
  <Segment.Indicator />
</Segment>
```

### Bad

```tsx
<Segment>
  <Segment.Separator>—</Segment.Separator>
</Segment>
```

### Good

```tsx
<Segment defaultValue="a">
  <Segment.Button value="a">A</Segment.Button>
  <Segment.Separator />
  <Segment.Button value="b">B</Segment.Button>
  <Segment.Indicator />
</Segment>
```