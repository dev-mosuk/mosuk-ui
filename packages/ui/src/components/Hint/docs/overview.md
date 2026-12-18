# Hint

Импорт: `@mosuk/ui/components/Hint`

Legacy (deprecated): `@mosuk/ui/components/hint` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { Hint } from '@mosuk/ui/components/Hint';
```

## Когда использовать

Вторичный текст под полем или блоком: подсказка формата, предупреждение, успех. `Hint` стилизует типографику и опциональную иконку; для полей внутри `Fieldset` часто удобнее `Fieldset.Hint` с типом info / error.

## Anatomy

```tsx
import { Hint } from '@mosuk/ui/components/Hint';

// Hint — корень (default <p>)
// Hint.ENUMS.Variant | Animation | Press
```

## Usage

```tsx
import { Hint } from '@mosuk/ui/components/Hint';
import { Info } from 'lucide-react';

export default function Example() {
  return (
    <Hint variant='secondary' type='p3'>
      <Info strokeWidth={2} />
      Пароль не короче 8 символов.
    </Hint>
  );
}
```

## Examples

### Вариант red

```tsx
import { Hint } from '@mosuk/ui/components/Hint';

export default function Example() {
  return <Hint variant='red'>Обязательное поле</Hint>;
}
```

### С иконкой и press

```tsx
import { Hint } from '@mosuk/ui/components/Hint';
import { AlertTriangle } from 'lucide-react';

export default function Example() {
  return (
    <Hint variant='orange' press='highlight' type='p3'>
      <AlertTriangle strokeWidth={2} />
      Проверьте данные
    </Hint>
  );
}
```

### Полиморфный as

```tsx
import { Hint } from '@mosuk/ui/components/Hint';

export default function Example() {
  return (
    <Hint as='span' variant='tertiary' type='caption'>
      Сноска
    </Hint>
  );
}
```



### Длинная подсказка в форме

```tsx
import { Hint } from '@mosuk/ui/components/Hint';

export default function Example() {
  return (
    <Hint variant='blue' type='p3' className='max-w-md'>
      Мы отправим код на email. Если письма нет — проверьте спам и подождите до 5 минут.
    </Hint>
  );
}
```

### Shimmer для заметного CTA-текста

```tsx
import { Hint } from '@mosuk/ui/components/Hint';

export default function Example() {
  return (
    <Hint variant='primary' animation='shimmer' type='p2'>
      Акция действует до конца недели
    </Hint>
  );
}
```

## Styling

### Props вместо самодельных классов

`variant` (цвет), `type` (шаг Typography), `animation`, `press`. Не дублируйте `text-*` / `text-red-500` поверх `variant='red'`.

### data-*

Как у Typography/chip-подобных текстов: `data-variant`, `data-press`, `data-animation` (см. реализацию компонента).

### CSS variables

В `styles/styles.module.css` фича **не объявляет** собственных `--hint-*`. Используются глобальные токены типографики и `currentColor` для SVG. Не выдумывайте `--hint-color` на родителе.

### className layout-only

Отступы (`mt-2`), `max-w-prose`. Цвет — через `variant`.

## API

### Hint

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'p'` | |
| `ref` | `Ref<any>` | — | |
| `type` | `TypographyType` | — | Размер/стиль текста |
| `variant` | `'primary'` \| `'secondary'` \| `'tertiary'` \| `'red'` \| `'green'` \| `'blue'` \| `'orange'` \| `'yellow'` | `'secondary'` | Цвет |
| `animation` | `'none'` \| `'shimmer'` | `'none'` | |
| `press` | `'none'` \| `'scale'` \| `'highlight'` \| `'ripple'` \| `false` | `'none'` | |
| `onPointerDown` | `PointerEventHandler` | — | |
| `className` | `string` | — | |
| + attrs `as` | `PropsOf<C>` без `color` | — | |

`Hint.ENUMS`: Variant, Animation, Press.

## Accessibility

Используйте достаточный контраст `variant`. Для ошибок формы предпочитайте `aria-describedby` от поля к тексту Hint. Иконки декоративные — помечайте `aria-hidden` при дублировании смысла текстом.

## Anti-patterns

### Bad

```tsx
<div style={{ color: 'red' }}>
  <Hint variant='primary'>Ошибка</Hint>
</div>
```

### Good

```tsx
<Hint variant='red' type='p3'>Ошибка</Hint>
```
