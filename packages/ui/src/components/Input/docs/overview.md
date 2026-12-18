# Input

Импорт: `@mosuk/ui/components/Input`

Legacy (deprecated): `@mosuk/ui/components/input` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { Input } from '@mosuk/ui/components/Input';
```

## Когда использовать

Однострочный ввод в формах: email, пароль, поиск, число, телефон (через `type`). Поле отвечает за размер, вариант оформления, состояния disabled / readonly / danger и отклик press. Подписи, пояснения и ошибки выносите в `Fieldset` или `Hint` снаружи — не вкладывайте `Typography` в value поля.

Маски, телефонный формат и search с отдельным UX — другие entrypoint пакета, не пропсы этого `Input`.

## Anatomy

Публичная поверхность — один корневой компонент и namespace типов:

```tsx
import { Input } from '@mosuk/ui/components/Input';

// Input — host (по умолчанию <input>)
// Input.ENUMS.Variant | Press | Animation
```

## Usage

Контролируемое поле с реальными пропами kit:

```tsx
'use client';

import { Input } from '@mosuk/ui/components/Input';
import { useState } from 'react';

export default function EmailField() {
  const [value, setValue] = useState('');

  return (
    <Input
      type='email'
      size={9}
      variant='outline'
      placeholder='name@mosuk.ru'
      value={value}
      onChange={(event) => setValue(event.target.value)}
      className='w-full max-w-sm'
    />
  );
}
```

## Examples

### Контролируемое поле outline

```tsx
'use client';

import { Input } from '@mosuk/ui/components/Input';
import { useState } from 'react';

export default function Example() {
  const [value, setValue] = useState('');
  return (
    <Input
      type='text'
      size={9}
      variant='outline'
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder='Имя'
    />
  );
}
```

### Ошибка через isDanger

```tsx
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <Input
      type='email'
      size={9}
      variant='outline'
      isDanger
      defaultValue='not-an-email'
      aria-describedby='email-error'
    />
  );
}
```

### Press ripple и полиморфность as

```tsx
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <Input
      as='input'
      size={10}
      variant='primary'
      press='ripple'
      placeholder='С ripple'
    />
  );
}
```

## Styling

### Props вместо самодельных классов

| Задача | Проп | Значения |
| --- | --- | --- |
| Высота | `size` | число шагов spacing (по умолчанию 9) |
| Заливка / обводка | `variant` | `primary` \| `secondary` \| `outline` \| `ghost` |
| Ошибка | `isDanger` | `boolean` + `aria-invalid` |
| Отклик | `press` | `none` \| `scale` \| `highlight` \| `ripple` \| `false` |
| Декор | `animation` | `none` \| `shimmer` |
| Ширина в сетке | `className` | `w-full`, `max-w-*` |

Не дублируйте высоту утилитами `h-*` / `input-size-*` на том же узле, если уже задан `size`.

### data-*

| Атрибут | Источник | Смысл |
| --- | --- | --- |
| `data-variant` | `variant` | Токены фона и рамки |
| `data-press` | `press` | Анимация нажатия |
| `data-animation` | `animation` | Shimmer |
| `data-danger` | `isDanger` | Палитра ошибки |
| `data-active` | `isActive` или `data-active` в rest | Hover/active-поверхность |
| `data-focus` | `isFocused` или `data-focus` в rest | Визуальный focus без :focus |
| `data-ios-zoom-lock` | kit (touch) | font-size 16px на iOS |

### CSS variables

Переменные объявлены в `styles/styles.module.css` и `styles/utilities.css`. Менять их с родителя через селектор потомка **запрещено** — используйте `variant`, `size`, `isDanger`.

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--input-size-prop` | prop `size` → inline style | Базовая высота поля |
| `--input-size` | utility `input-size-*` (редко) | Переопределение высоты |
| `--input-variant` | utilities `input-variant-*` | Зеркало variant |
| `--input-animation` | utilities `input-animation-*` | Зеркало animation |
| `--input-press` | utilities `input-press-*` | Зеркало press |
| `--input-bg` | kit (variant / тема) | Фон |
| `--input-bg-hover` | kit | Фон hover / data-active |
| `--input-bg-focus` | kit | Фон :focus |
| `--input-color` | kit | Цвет текста |
| `--input-placeholder` | kit | Placeholder |
| `--input-border` | kit | Рамка |
| `--input-border-hover` | kit | Рамка hover |
| `--input-border-focus` | kit | Рамка focus |
| `--input-outline` | kit | outline |
| `--input-shadow` | kit | box-shadow |
| `--press-inline-size` | kit при `press='scale'` | Ширина для scale |
| `--press-x`, `--press-y` | kit при `press='ripple'` | Центр ripple |

В CSS также читается глобальный `--action-press-scale-inset` (тема), не объявляется в фиче.

### className layout-only

Допустимы классы раскладки: `w-full`, `max-w-sm`, `min-w-0`, внешние отступы контейнера. Не задавайте цвет текста, фон и рамку поля — за это отвечают `variant` и `isDanger`.

## API

### Input

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'input'` | Полиморфный host |
| `ref` | `Ref<any>` | — | Реф на host |
| `size` | `number` | `9` | Высота в шагах `--spacing` |
| `variant` | `'primary'` \| `'secondary'` \| `'outline'` \| `'ghost'` | `'primary'` | Визуальный стиль |
| `animation` | `'none'` \| `'shimmer'` | `'none'` | Декоративная анимация |
| `press` | `'none'` \| `'scale'` \| `'highlight'` \| `'ripple'` \| `false` | `'none'` | Отклик нажатия |
| `isDisabled` | `boolean` | `false` | `disabled` + opacity |
| `isReadOnly` | `boolean` | `false` | `readOnly` |
| `isRequired` | `boolean` | `false` | `required` |
| `isDanger` | `boolean` | `false` | `aria-invalid`, `data-danger` |
| `isActive` | `boolean` | `false` | `data-active` |
| `isFocused` | `boolean` | `false` | `data-focus` |
| `style` | `CSSProperties` | — | Мерж с `--input-size-prop` |
| `onPointerDown` | `PointerEventHandler` | — | После записи press-координат |
| `onFocus` | `FocusEventHandler` | — | + iOS zoom lock |
| `onBlur` | `FocusEventHandler` | — | |
| `id` | `string` | `useId()` | |
| `name` | `string` | `id` | |
| `className` | `string` | — | Последний в цепочке |
| `children` | `ReactNode` | — | Редко; не Typography для label |
| + attrs `as` | `PropsOf<C>` | — | `type`, `value`, `onChange`, placeholder… |
| `disabled` | `never` | — | deprecated → `isDisabled` |
| `readOnly` | `never` | — | deprecated → `isReadOnly` |
| `required` | `never` | — | deprecated → `isRequired` |

Enum: `Input.ENUMS.Variant`, `Input.ENUMS.Press`, `Input.ENUMS.Animation`.

## Accessibility

- Используйте видимый `<label>` или `aria-label` / `aria-labelledby` снаружи; kit генерирует стабильные `id` / `name`.
- `isDanger` выставляет `aria-invalid`; связывайте текст ошибки через `aria-describedby` и `Fieldset.Hint type='error'`.
- `isDisabled` / `isReadOnly` мапятся на нативные атрибуты.
- Shimmer и press уважают `prefers-reduced-motion` в CSS.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--input-bg' as string]: 'red' }}>
  <Input variant='primary' />
</div>
```

### Good

```tsx
<Input variant='outline' isDanger={hasError} aria-describedby='err' />
```
