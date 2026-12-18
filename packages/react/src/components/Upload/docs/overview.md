# Upload

Импорт: `@mosuk/ui/components/Upload`

Legacy (deprecated): `@mosuk/ui/components/upload` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { Upload } from '@mosuk/ui/components/Upload';
```

## Когда использовать

Скрытый `<input type="file">` и видимый триггер `Upload.Open` (label). `onChange` отдаёт `File[]`. Подходит для drag-free кнопок «Выбрать файл».

## Anatomy

```tsx
import { Upload } from '@mosuk/ui/components/Upload';

<Upload accept='image/*' onChange={(files) => {}}>
  <Upload.Open>
    <button type='button'>Загрузить</button>
  </Upload.Open>
</Upload>
```

Части: `Upload`, `Upload.Open`.

## Usage

```tsx
'use client';

import { Upload } from '@mosuk/ui/components/Upload';
import { Button } from '@mosuk/ui/components/Button';

export default function PickImage() {
  return (
    <Upload accept='image/png,image/jpeg' multiple onChange={(files) => console.log(files)}>
      <Upload.Open>
        <Button size={8} variant='secondary' format='button' type='button'>
          Выбрать фото
        </Button>
      </Upload.Open>
    </Upload>
  );
}
```

## Examples

### Один файл

```tsx
import { Upload } from '@mosuk/ui/components/Upload';
import { Button } from '@mosuk/ui/components/Button';

export default function Example() {
  return (
    <Upload accept='.pdf' onChange={(f) => console.log(f[0]?.name)}>
      <Upload.Open>
        <Button size={8} variant='outline' type='button'>PDF</Button>
      </Upload.Open>
    </Upload>
  );
}
```

### multiple + capture

```tsx
import { Upload } from '@mosuk/ui/components/Upload';

export default function Example() {
  return (
    <Upload multiple capture='environment' accept='image/*'>
      <Upload.Open as='label' className='cursor-pointer underline'>
        Сделать фото
      </Upload.Open>
    </Upload>
  );
}
```

### isDisabled

```tsx
import { Upload } from '@mosuk/ui/components/Upload';
import { Button } from '@mosuk/ui/components/Button';

export default function Example() {
  return (
    <Upload isDisabled>
      <Upload.Open>
        <Button isDisabled size={8} type='button'>Недоступно</Button>
      </Upload.Open>
    </Upload>
  );
}
```

### isRequired в форме

```tsx
import { Upload } from '@mosuk/ui/components/Upload';

export default function Example() {
  return (
    <Upload name='attachment' isRequired accept='*/*' form='my-form'>
      <Upload.Open>Добавить вложение</Upload.Open>
    </Upload>
  );
}
```

## Styling

### Props вместо самодельных классов

Скрытый input — класс `styles.input` (`display: none`). Триггер стилизуйте в children `Upload.Open`, не переопределяйте input через CSS.

### data-*

`disabled` / `aria-disabled` на fieldset host блокирует `.open` (opacity, pointer-events).

### CSS variables

В стилях Upload **нет** собственных `--upload-*`. Только layout-классы fieldset. Не изобретайте переменные для скрытого input.

### className layout-only

На `Upload` и `Upload.Open` — раскладка; кнопку оформляйте `Button`.

## API

### Upload

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'fieldset'` | Host |
| `ref` | `Ref<any>` | — | |
| `accept` | string | — | input accept |
| `capture` | string | — | |
| `multiple` | boolean | — | |
| `form` | string | — | |
| `id` | string | useId | id file input |
| `name` | string | id | |
| `isDisabled` | boolean | — | |
| `isReadOnly` | boolean | — | |
| `isRequired` | boolean | — | |
| `onChange` | `(files: File[]) => void` | — | Не DOM onChange |
| `className` | string | — | |
| `children` | ReactNode | Open trigger |

### Upload.Open

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'label'` | |
| `ref` | `Ref<any>` | — | |
| `htmlFor` | string | из context id | Связь с input |
| `className` | string | — | |
| `children` | ReactNode | — | |

## Accessibility

`Upload.Open` по умолчанию `label` с `htmlFor` на скрытый input. Клавиатура активирует выбор файла через label. Для кастомной кнопки сохраняйте `type='button'` и не дублируйте input.

## Anti-patterns

### Bad

```tsx
<input type='file' className='hidden' />
<Upload><Upload.Open>...</Upload.Open></Upload>
```

### Good

```tsx
<Upload accept='image/*'>
  <Upload.Open><Button type='button'>Файл</Button></Upload.Open>
</Upload>
```


### Отображение выбранных имён снаружи

```tsx
'use client';

import { Upload } from '@mosuk/ui/components/Upload';
import { Button } from '@mosuk/ui/components/Button';
import { useState } from 'react';

export default function Example() {
  const [names, setNames] = useState<string[]>([]);
  return (
    <>
      <Upload multiple onChange={(files) => setNames(files.map((f) => f.name))}>
        <Upload.Open>
          <Button size={8} variant='primary' type='button'>Файлы</Button>
        </Upload.Open>
      </Upload>
      {names.length > 0 && <p>{names.join(', ')}</p>}
    </>
  );
}

`onChange` kit вызывается только при непустом `files`; для сброса значения используйте key на Upload или ref input снаружи по политике приложения.


### readOnly без disabled-стиля

```tsx
import { Upload } from '@mosuk/ui/components/Upload';

export default function Example() {
  return (
    <Upload isReadOnly accept='.csv'>
      <Upload.Open as='span'>Только просмотр политики загрузки</Upload.Open>
    </Upload>
  );
}
