# InputOtp

Импорт: `@mosuk/ui/components/InputOtp`

Legacy (deprecated): `@mosuk/ui/components/input-otp` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { InputOtp } from '@mosuk/ui/components/InputOtp';
```

## Когда использовать

Ввод одноразового кода (SMS, email, 2FA): несколько слотов, автопереход, paste, скрытый validation input от Base UI. Корень наследует OTP-состояние; каждый слот — `InputOtp.Input` на базе `Input`.

## Anatomy

Только части из `index.ts`:

```tsx
import { InputOtp } from '@mosuk/ui/components/InputOtp';

<InputOtp length={6}>
  <InputOtp.Input />
  <InputOtp.Input />
  ...
</InputOtp>
```

- `InputOtp` — `OTPField.Root` + layout
- `InputOtp.Input` — `OTPField.Input` + `Input`

## Usage

```tsx
'use client';

import { InputOtp } from '@mosuk/ui/components/InputOtp';
import { useState } from 'react';

export default function OtpForm() {
  const [value, setValue] = useState('');
  return (
    <InputOtp
      length={6}
      size={10}
      variant='outline'
      value={value}
      onValueChange={setValue}
      autoComplete='one-time-code'
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <InputOtp.Input key={i} />
      ))}
    </InputOtp>
  );
}
```

## Examples

### Шесть слотов outline

```tsx
import { InputOtp } from '@mosuk/ui/components/InputOtp';

export default function Example() {
  return (
    <InputOtp length={6} variant='outline' size={9}>
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
    </InputOtp>
  );
}
```

### Маска и numeric

```tsx
import { InputOtp } from '@mosuk/ui/components/InputOtp';

export default function Example() {
  return (
    <InputOtp length={4} mask validationType='numeric' size={11}>
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
      <InputOtp.Input />
    </InputOtp>
  );
}
```

### onValueComplete + autoSubmit

```tsx
'use client';

import { InputOtp } from '@mosuk/ui/components/InputOtp';

export default function Example() {
  return (
    <InputOtp
      length={6}
      autoSubmit
      onValueComplete={(code) => console.log(code)}
      isRequired
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <InputOtp.Input key={i} variant='primary' />
      ))}
    </InputOtp>
  );
}
```

### Отдельный size на слоте

```tsx
import { InputOtp } from '@mosuk/ui/components/InputOtp';

export default function Example() {
  return (
    <InputOtp length={3} size={8}>
      <InputOtp.Input size={12} />
      <InputOtp.Input />
      <InputOtp.Input />
    </InputOtp>
  );
}
```

## Styling

### Props вместо самодельных классов

`size` и `variant` на корне наследуются слотам `InputOtp.Input`, если не переопределены. Ширина слота задаётся `--input-otp-size-prop`, не `w-12` на каждом input.

### data-*

Base UI OTP выставляет data-атрибуты состояния на root; слоты `Input` — `data-variant`, `data-danger` и т.д.

### CSS variables

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--input-otp-size-prop` | `size` на `InputOtp` | Размер клетки |
| `--input-otp-size` | utility `input-otp-size-*` | Переопределение |
| `--input-size` | utility Input (fallback в CSS) | Запасной размер |
| `--input-size-prop` | `InputOtp.Input` → `Input` | Высота Input внутри |

Токены `--input-bg` и др. приходят от `Input` в каждом слоте. **Не** задавайте `--input-otp-size` на родительском `div` формы.

### className layout-only

На root — `justify-center`, gap уже в kit. На `InputOtp.Input` — избегайте фиксированной ширины в px.

## API

### InputOtp

Собственные пропы + OTPField.Root (через `is*` вместо disabled/readOnly/required):

| Prop | Тип | Описание |
| --- | --- | --- |
| `size` | `number` | Наследуется в `InputOtp.Input` |
| `variant` | Input variant | Наследуется |
| `isDisabled` | `boolean` | → `disabled` на root |
| `isReadOnly` | `boolean` | |
| `isRequired` | `boolean` | |
| `length` | `number` | **Обязателен** — число слотов |
| `value` / `defaultValue` | `string` | OTP строка |
| `onValueChange` | `(value, details) => void` | |
| `onValueInvalid` | fn | Отклонённые символы |
| `onValueComplete` | fn | Код заполнен |
| `autoComplete` | `string` | default `one-time-code` |
| `form` | `string` | |
| `autoSubmit` | `boolean` | |
| `mask` | `boolean` | |
| `inputMode` | inputMode | |
| `validationType` | OTP validation | default `numeric` |
| `normalizeValue` | `(v) => string` | |
| `name` | `string` | hidden input |
| `id` | `string` | |
| `className` / `style` | | на root |

### InputOtp.Input

Полный `Input.Props<'input'>`: `size`, `variant`, `isDanger`, `type`, … Пропы `isDisabled` / `isReadOnly` / `isRequired` наследуются с root, если не заданы на слоте.

## Accessibility

`length` обязателен для разметки validation input. Используйте `autoComplete='one-time-code'`. Свяжите описание с `aria-describedby` снаружи. Label — вне OTP, не внутри слота.

## Anti-patterns

### Bad

```tsx
<form style={{ ['--input-otp-size' as string]: '5' }}>
  <InputOtp length={6}><InputOtp.Input /></InputOtp>
</form>
```

### Good

```tsx
<InputOtp length={6} size={10} variant='outline'>
  ...
</InputOtp>
```


Дополнительно: для 2FA связывайте `onValueComplete` с submit формы; не дублируйте скрытый input — Base UI добавляет validation input сам.

<!-- agent: заполнение слотов через map предпочтительнее copy-paste для длинных OTP. -->

При `validationType='numeric'` paste буфера обмена фильтруется до цифр; не подменяйте логику своим `onChange` на каждом Input.