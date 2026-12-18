# Switch

Импорт: `@mosuk/ui/components/Switch`

Legacy (deprecated): `@mosuk/ui/components/switch`.

```tsx
import { Switch } from '@mosuk/ui/components/Switch';
```

## Когда использовать

- Мгновенное включение/выключение настройки (без отдельной кнопки «Сохранить»).
- Два взаимоисключающих состояния on/off с визуальным треком.

Для согласия в форме, списков опций и «частично выбрано» — `Checkbox`. Не используйте Switch как иконку+текст внутри `Button`.

## Anatomy

```tsx
import { Switch } from '@mosuk/ui/components/Switch';

<Switch>
  <Switch.Thumb />
</Switch>
```

- `Switch` — корень (`Switch.ENUMS.Variant`).
- `Switch.Thumb` — бегунок на треке.

## Usage

```tsx
<Switch
  variant='outline'
  size={6}
  isSelected={enabled}
  onChange={setEnabled}
  isDisabled={pending}
>
  <Switch.Thumb />
</Switch>
```

Подпись — снаружи: `label` + `htmlFor` или текст рядом, не внутри `Switch`.

## Examples

### С подписью

```tsx
'use client';

import classNames from 'classnames';
import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';

export default function Example() {
  const [notifications, setNotifications] = useState(true);

  return (
    <label htmlFor='notify' className={classNames('flex items-center gap-3', 'select-none')}>
      <Switch
        id='notify'
        isSelected={notifications}
        onChange={setNotifications}
        variant='primary'
      >
        <Switch.Thumb />
      </Switch>
      Уведомления
    </label>
  );
}
```

### Контролируемый + disabled

```tsx
'use client';

import { Switch } from '@mosuk/ui/components/Switch';
import { useState } from 'react';

export default function Example() {
  const [on, setOn] = useState(false);

  return (
    <Switch isSelected={on} onChange={setOn} isDisabled>
      <Switch.Thumb />
    </Switch>
  );
}
```

### Invalid и outline

```tsx
'use client';

import { Switch } from '@mosuk/ui/components/Switch';

export default function Example() {
  return (
    <Switch variant='outline' size={5} isInvalid defaultSelected>
      <Switch.Thumb />
    </Switch>
  );
}
```

## Styling

### Props вместо самодельных классов

| Задача | Prop |
| --- | --- |
| Размер | `size` (default 5) |
| Трек | `variant`: `primary` \| `secondary` \| `tertiary` \| `outline` |
| Ошибка | `isInvalid` |

Утилиты: `switch-size-*`, `switch-variant-*` (`styles/utilities.css`).

### data-*

| Атрибут | Когда |
| --- | --- |
| `data-variant` | `variant` |
| `data-size` | Передан `size` |
| `data-invalid` | `isInvalid` |
| `data-checked`, `data-disabled` | Base UI |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--switch-size-prop` | Prop `size` (inline) |
| `--switch-size` | Утилита `switch-size-*` |
| `--switch-variant` | Утилита `switch-variant-*` |
| `--switch-track-off` | Стили / `data-variant` |
| `--switch-track-on` | Стили (вкл., primary-500) |
| `--switch-thumb` | Стили модуля |
| `--switch-thumb-color` | Стили модуля |
| `--switch-border` | Стили / variant `outline` |

Не задавайте `--switch-track-on` с родителя для «брендового» цвета — меняйте тему глобально или `variant`.

### className layout only

`className` на корне — `shrink-0`, выравнивание в flex. Без произвольных `rounded-full` / `bg-*`, перекрывающих трек.

## API

### Switch

| Prop | Тип |
| --- | --- |
| `size` | `number \| undefined` |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline'` |
| `defaultSelected` | `boolean \| undefined` |
| `isSelected` | `boolean \| undefined` |
| `isDisabled` | `boolean \| undefined` |
| `isReadOnly` | `boolean \| undefined` |
| `isRequired` | `boolean \| undefined` |
| `isInvalid` | `boolean \| undefined` |
| `onChange` | `(isSelected: boolean) => void` |
| `id` | `string \| undefined` |
| `name` | `string \| undefined` |
| `className` | `string \| undefined` |
| `style` | `CSSProperties \| undefined` |
| `children` | `ReactNode` |
| `ref` | `Ref<HTMLButtonElement> \| undefined` |

Остальное — `@base-ui/react/switch` `Switch.Root` (без `checked`/`disabled`/… — см. `is*`).

### Switch.Thumb

Тип: `Switch.Thumb.Props` = `BaseSwitch.Thumb.Props` (`className`, `children`, `ref`, …).

## Accessibility

- Корень — переключатель; подпись через `label` + `id`.
- `isInvalid` → `aria-invalid`, `data-invalid`.
- Не дублируйте кликабельную зону: один `Switch` на одну настройку.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--switch-track-on' as string]: '#22c55e' }}>
  <Switch className='bg-green-500'>
    <Switch.Thumb />
    Вкл
  </Switch>
</div>
```

### Good

```tsx
<Switch variant='primary' isSelected={on} onChange={setOn}>
  <Switch.Thumb />
</Switch>
```

Без текста внутри корня. Без parent overrides `--switch-*`. Без `Typography` как единственного child вместо `Switch.Thumb`.