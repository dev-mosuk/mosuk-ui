# InputGroup

Импорт: `@mosuk/ui/components/InputGroup`

Legacy (deprecated): `@mosuk/ui/components/input-group` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
```

## Когда использовать

Одна строка ввода с префиксом или постфиксом: валюта, единицы, иконка, кнопка. `InputGroup` задаёт общий `variant`, `size`, `isDisabled` и контекст; внутрь кладите `Input` / `InputOtp.Input` и слоты `Prefix` / `Postfix`.

## Anatomy

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';

<InputGroup>
  <InputGroup.Prefix>...</InputGroup.Prefix>
  <Input />
  <InputGroup.Postfix>...</InputGroup.Postfix>
</InputGroup>
```

Части: `InputGroup`, `InputGroup.Prefix`, `InputGroup.Postfix`.

## Usage

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';
import { Search } from 'lucide-react';

export default function SearchRow() {
  return (
    <InputGroup size={9} variant='outline'>
      <InputGroup.Prefix>
        <Search strokeWidth={2} />
      </InputGroup.Prefix>
      <Input type='search' placeholder='Поиск' />
    </InputGroup>
  );
}
```

## Examples

### Префикс-иконка

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';
import { Mail } from 'lucide-react';

export default function Example() {
  return (
    <InputGroup variant='primary' size={9}>
      <InputGroup.Prefix><Mail strokeWidth={2} /></InputGroup.Prefix>
      <Input type='email' placeholder='Email' />
    </InputGroup>
  );
}
```

### Постфикс «₽»

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <InputGroup variant='outline' size={10}>
      <Input type='number' placeholder='0' />
      <InputGroup.Postfix>₽</InputGroup.Postfix>
    </InputGroup>
  );
}
```

### Disabled на группе

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <InputGroup isDisabled size={9}>
      <Input defaultValue='Недоступно' />
    </InputGroup>
  );
}
```

### Prefix + Postfix

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <InputGroup size={8} variant='secondary'>
      <InputGroup.Prefix>https://</InputGroup.Prefix>
      <Input placeholder='site.ru' />
      <InputGroup.Postfix>.com</InputGroup.Postfix>
    </InputGroup>
  );
}
```

## Styling

### Props вместо самодельных классов

`variant`, `size`, `isDisabled` на `InputGroup` — контекст для дочернего `Input`. Не оборачивайте в лишний flex с border — kit уже стыкует слоты.

### data-*

Группа и prefix/postfix используют классы module; `Input` внутри сохраняет свои `data-variant` (синхронизируйте variant группы и поля).

### CSS variables

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--input-size-prop` | `size` на группе | Высота ряда |

Собственных `--input-group-*` нет. Токены поля — от вложенного `Input`. Не задавайте `--input-size-prop` на внешнем layout-контейнере, если группа уже получает `size`.

### className layout-only

На root: `w-full`. Prefix/Postfix: не задавайте цвет иконки через произвольные CSS vars.

## API

### InputGroup

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `variant` | Input variant | — | Контекст для Input |
| `size` | `number` | — | Контекст высоты |
| `isDisabled` | `boolean` | — | Блокирует группу |
| `className` | `string` | — | |
| `children` | `ReactNode` | — | Prefix, Input, Postfix |
| + HTMLAttributes div | | | |

### InputGroup.Prefix / Postfix

| Prop | Тип | Описание |
| --- | --- | --- |
| `className` | `string` | |
| `children` | `ReactNode` | Иконка или текст |
| + span attrs | | |

## Accessibility

Prefix/postfix должны быть декоративными или дублироваться в `aria-label` поля. Не вкладывайте интерактивные кнопки в Prefix без отдельного focus order — используйте `Button` снаружи или postfix-action паттерн приложения.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--input-size-prop' as string]: 12 }}>
  <InputGroup size={9}><Input /></InputGroup>
</div>
```

### Good

```tsx
<InputGroup size={11} variant='outline'><Input /></InputGroup>
```


### Размеры secondary + search

```tsx
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <InputGroup variant='secondary' size={9} className='w-full max-w-lg'>
      <Input type='search' placeholder='Найти товар' />
      <InputGroup.Postfix>⌘K</InputGroup.Postfix>
    </InputGroup>
  );
}
```

Контекст `InputGroup` прокидывает `size`/`variant` вложенному `Input` через React context — проверяйте в DevTools, что дочерний Input не переопределяет variant без причины.


### Совместно с Fieldset

```tsx
import { Fieldset } from '@mosuk/ui/components/Fieldset';
import { InputGroup } from '@mosuk/ui/components/InputGroup';
import { Input } from '@mosuk/ui/components/Input';

export default function Example() {
  return (
    <Fieldset>
      <Fieldset.Field>
        <Fieldset.Field.Label>Телефон</Fieldset.Field.Label>
        <InputGroup size={9} variant='outline'>
          <InputGroup.Prefix>+7</InputGroup.Prefix>
          <Input type='tel' />
        </InputGroup>
      </Fieldset.Field>
    </Fieldset>
  );
}

Горизонтальный ряд в group — flex; не добавляйте `flex` на тот же узел, что ломает скругления стыка.
