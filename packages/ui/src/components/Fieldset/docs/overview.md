# Fieldset

Импорт: `@mosuk/ui/components/Fieldset`

Legacy (deprecated): `@mosuk/ui/components/fieldset` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { Fieldset } from '@mosuk/ui/components/Fieldset';
```

## Когда использовать

Группа поля с плавающим label, нативным `fieldset` и подсказками info / success / warning / error. Связывает `id` / `name` между `Field.Label` и `Field.Input`. Для standalone hint под полем можно `Fieldset.Hint` или отдельный `Hint`.

## Anatomy

```tsx
import { Fieldset } from '@mosuk/ui/components/Fieldset';

<Fieldset>
  <Fieldset.Field>
    <Fieldset.Field.Label>Email</Fieldset.Field.Label>
    <Fieldset.Field.Input placeholder='...' />
  </Fieldset.Field>
  <Fieldset.Hint type='info'>...</Fieldset.Hint>
</Fieldset>
```

Части: `Fieldset`, `Fieldset.Field`, `Fieldset.Field.Label`, `Fieldset.Field.Input`, `Fieldset.Hint`. Enum: `Fieldset.ENUMS.Type`.

## Usage

```tsx
'use client';

import { Fieldset } from '@mosuk/ui/components/Fieldset';

export default function EmailField() {
  return (
    <Fieldset>
      <Fieldset.Field>
        <Fieldset.Field.Label>Email</Fieldset.Field.Label>
        <Fieldset.Field.Input type='email' placeholder='name@mosuk.ru' />
      </Fieldset.Field>
      <Fieldset.Hint type='info'>Мы не передаём адрес третьим лицам.</Fieldset.Hint>
    </Fieldset>
  );
}
```

## Examples

### Ошибка validation

```tsx
import { Fieldset } from '@mosuk/ui/components/Fieldset';

export default function Example() {
  return (
    <Fieldset>
      <Fieldset.Field>
        <Fieldset.Field.Label>Пароль</Fieldset.Field.Label>
        <Fieldset.Field.Input type='password' />
      </Fieldset.Field>
      <Fieldset.Hint type='error'>Минимум 8 символов</Fieldset.Hint>
    </Fieldset>
  );
}
```

### Несколько полей

```tsx
import { Fieldset } from '@mosuk/ui/components/Fieldset';

export default function Example() {
  return (
    <Fieldset>
      <Fieldset.Field>
        <Fieldset.Field.Label>Имя</Fieldset.Field.Label>
        <Fieldset.Field.Input />
      </Fieldset.Field>
      <Fieldset.Field>
        <Fieldset.Field.Label>Фамилия</Fieldset.Field.Label>
        <Fieldset.Field.Input />
      </Fieldset.Field>
    </Fieldset>
  );
}
```

### isDisabled на группе

```tsx
import { Fieldset } from '@mosuk/ui/components/Fieldset';

export default function Example() {
  return (
    <Fieldset isDisabled>
      <Fieldset.Field>
        <Fieldset.Field.Label>Поле</Fieldset.Field.Label>
        <Fieldset.Field.Input defaultValue='off' />
      </Fieldset.Field>
    </Fieldset>
  );
}
```

### Кастомный контрол через as на Input

```tsx
import { Fieldset } from '@mosuk/ui/components/Fieldset';
import { Textarea } from '@mosuk/ui/components/Textarea';

export default function Example() {
  return (
    <Fieldset>
      <Fieldset.Field>
        <Fieldset.Field.Label>Комментарий</Fieldset.Field.Label>
        <Fieldset.Field.Input as={Textarea} rows={4} placeholder='Текст' />
      </Fieldset.Field>
    </Fieldset>
  );
}
```

## Styling

### Props вместо самодельных классов

`Fieldset.Hint type` меняет цвет рамки поля. Не рисуйте border на `.field` вручную.

### data-*

Специфичных data-* на корне нет; состояние error — через классы hint type.

### CSS variables

В стилях Fieldset **нет** собственных `--fieldset-*`. Используются глобальные `--spacing`, `--color-zinc-500`, `white` / dark фон label. Потребитель не объявляет CSS-переменные для этой фичи.

### className layout-only

На `Fieldset`: `gap` уже в kit; внешние `mb-*` допустимы.

## API

### Fieldset

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'fieldset'` | |
| `ref` | `Ref<any>` | — | |
| `isDisabled` | `boolean` | — | `disabled` на fieldset |
| `className` | `string` | — | |
| `children` | `ReactNode` | — | |
| + PropsOf as | | | |
| `id` / `name` | context | — | Опционально из Partial<FieldsetContextProps> |

### Fieldset.Field

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `'div'` | | Строка поля |
| `ref` | `Ref<any>` | | |
| `className` | `string` | | |
| `children` | `ReactNode` | Label + Input |

### Fieldset.Field.Label

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | default `'label'` | |
| `ref` | `Ref<any>` | |
| `htmlFor` | `string` | Авто из context |
| `className` | `string` | |
| `children` | `ReactNode` | Текст label |

### Fieldset.Field.Input

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | default `'input'` | Можно `Textarea` |
| `ref` | `Ref<any>` | |
| `id` / `name` / `placeholder` | `string` | id/name из provider |
| `className` | `string` | |
| + PropsOf as | | type, value, onChange… |

### Fieldset.Hint

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | default `'p'` | |
| `ref` | `Ref<any>` | |
| `type` | `'info'` \| `'success'` \| `'warning'` \| `'error'` | `Fieldset.ENUMS.Type` |
| `className` | `string` | |
| `children` | `ReactNode` | |

## Accessibility

Label связан с input через `htmlFor` / `id` из provider. При `type='error'` добавляйте `aria-describedby` на контрол. `isDisabled` на fieldset отключает все поля.

## Anti-patterns

### Bad

```tsx
<Fieldset.Field>
  <Typography>Email</Typography>
  <Fieldset.Field.Input />
</Fieldset.Field>
```

### Good

```tsx
<Fieldset.Field>
  <Fieldset.Field.Label>Email</Fieldset.Field.Label>
  <Fieldset.Field.Input type='email' />
</Fieldset.Field>
```
