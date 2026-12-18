# Textarea

Импорт: `@mosuk/ui/components/Textarea`

Legacy (deprecated): `@mosuk/ui/components/textarea` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { Textarea } from '@mosuk/ui/components/Textarea';
```

## Когда использовать

Многострочный ввод: комментарии, описания, сообщения. API близок к `Input` (variant, size, press, danger), плюс `minRows` / `maxRows` и `isAutoSize` через `react-textarea-autosize`. Подписи и ошибки — снаружи, через `Fieldset` / `Hint`.

## Anatomy

```tsx
import { Textarea } from '@mosuk/ui/components/Textarea';

// Textarea — host (по умолчанию <textarea>)
// Textarea.ENUMS.Variant | Press | Animation
```

## Usage

```tsx
'use client';

import { Textarea } from '@mosuk/ui/components/Textarea';
import { useState } from 'react';

export default function CommentBox() {
  const [value, setValue] = useState('');
  return (
    <Textarea
      size={9}
      variant='outline'
      minRows={3}
      maxRows={8}
      isAutoSize
      placeholder='Комментарий'
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className='w-full'
    />
  );
}
```

## Examples

### Авто-высота

```tsx
import { Textarea } from '@mosuk/ui/components/Textarea';

export default function Example() {
  return (
    <Textarea isAutoSize minRows={2} maxRows={6} variant='primary' placeholder='Растёт по тексту' />
  );
}
```

### Ghost без рамки

```tsx
import { Textarea } from '@mosuk/ui/components/Textarea';

export default function Example() {
  return <Textarea variant='ghost' size={8} defaultValue='Заметка' className='w-full' />;
}
```

### Ошибка и readonly

```tsx
import { Textarea } from '@mosuk/ui/components/Textarea';

export default function Example() {
  return (
    <Textarea
      variant='outline'
      isDanger
      isReadOnly
      defaultValue='Значение из API'
      aria-describedby='hint-id'
    />
  );
}
```

## Styling

### Props вместо самодельных классов

Используйте `size`, `variant`, `isDanger`, `press`, `animation`, `isAutoSize`, `minRows`, `maxRows`. Не задавайте `min-h-*` поверх `size` без необходимости.

### data-*

Как у `Input`: `data-variant`, `data-press`, `data-animation`, `data-danger`, `data-ios-zoom-lock`. У `Textarea` нет `isActive` / `isFocused` в публичном API.

### CSS variables

Стили переиспользуют те же токены, что и Input (`--input-bg`, `--input-color`, …) в `styles/styles.module.css`. Utilities: `--textarea-variant`, `--textarea-animation`, `--textarea-press`.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--input-size-prop` | `size` | Минимальная высота строки |
| `--input-bg` … `--input-border-focus` | kit по `variant` / теме | Оформление |
| `--textarea-variant` | utility | Зеркало variant |
| `--textarea-animation` | utility | animation |
| `--textarea-press` | utility | press |
| `--press-inline-size` | kit | scale press |
| `--press-x`, `--press-y` | kit | ripple |

Не переопределяйте `--input-*` на обёртке родителя.

### className layout-only

`w-full`, `max-w-*`, сетка. Не цвет и не padding-inline ghost — даёт `variant='ghost'`.

## API

### Textarea

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'textarea'` | Host |
| `ref` | `Ref<any>` | — | |
| `size` | `number` | `9` | Базовая высота |
| `variant` | `'primary'` \| `'secondary'` \| `'outline'` \| `'ghost'` | `'primary'` | |
| `animation` | `'none'` \| `'shimmer'` | `'none'` | |
| `press` | `'none'` \| `'scale'` \| `'highlight'` \| `'ripple'` \| `false` | `'none'` | |
| `minRows` | `number` | — | react-textarea-autosize |
| `maxRows` | `number` | — | |
| `isAutoSize` | `boolean` | `false` | Включает autosize |
| `isDisabled` | `boolean` | `false` | |
| `isReadOnly` | `boolean` | `false` | |
| `isRequired` | `boolean` | `false` | |
| `isDanger` | `boolean` | `false` | `aria-invalid` |
| `style` | `CSSProperties` | — | |
| `onPointerDown` | `PointerEventHandler` | — | |
| `onFocus` / `onBlur` | `FocusEventHandler` | — | |
| `id` / `name` / `className` / `children` | | | как Input |
| + attrs `as` | `PropsOf<C>` | — | value, onChange, placeholder… |
| `disabled` / `readOnly` / `required` | `never` | — | use `is*` |

`Textarea.ENUMS` — Variant, Press, Animation.

## Accessibility

Свяжите label с `id`; при `isDanger` — `aria-describedby` на текст ошибки. Autosize не ломает фокус и нативную навигацию.

## Anti-patterns

### Bad

```tsx
<div className='[&_textarea]:bg-red-500'>
  <Textarea variant='primary' />
</div>
```

### Good

```tsx
<Textarea variant='outline' isDanger={invalid} aria-describedby='err' />
```
