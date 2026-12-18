# File

Импорт: `@mosuk/ui/components/File`

Legacy (deprecated): `@mosuk/ui/components/file` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { File } from '@mosuk/ui/components/File';
```

## Когда использовать

Превью файла по URL или имени: картинка, иконка расширения, fallback при ошибке загрузки. Составной `File` с `File.View`, `File.Fallback`, `File.Icon`.

## Anatomy

```tsx
import { File } from '@mosuk/ui/components/File';

<File name='doc' extension='pdf' size={40} variant='secondary'>
  <File.View src='/preview.png' />
  <File.Fallback />
  <File.Icon />
</File>
```

Части: `File`, `File.View`, `File.Fallback`, `File.Icon`. `File.ENUMS`: Variant, Animation, Press.

## Usage

```tsx
import { File } from '@mosuk/ui/components/File';

export default function AvatarFile() {
  return (
    <File size={48} variant='outline' name='photo' extension='jpg'>
      <File.View src='https://example.com/a.jpg' alt='' />
      <File.Fallback delayMs={200}>IMG</File.Fallback>
      <File.Icon />
    </File>
  );
}
```

## Examples

### Только иконка расширения

```tsx
import { File } from '@mosuk/ui/components/File';

export default function Example() {
  return (
    <File size={40} variant='tertiary' name='report' extension='xlsx'>
      <File.Icon />
    </File>
  );
}
```

### Ghost без заливки

```tsx
import { File } from '@mosuk/ui/components/File';

export default function Example() {
  return (
    <File size={32} variant='ghost' extension='zip'>
      <File.Fallback>ZIP</File.Fallback>
    </File>
  );
}
```

### Shimmer и press

```tsx
import { File } from '@mosuk/ui/components/File';

export default function Example() {
  return (
    <File size={56} variant='primary' animation='shimmer' press='scale'>
      <File.View src='/load.png' />
      <File.Fallback />
    </File>
  );
}
```

### isDisabled

```tsx
import { File } from '@mosuk/ui/components/File';

export default function Example() {
  return (
    <File isDisabled size={40} variant='secondary' extension='pdf'>
      <File.Icon />
    </File>
  );
}
```

## Styling

### Props вместо самодельных классов

`size` (кратно spacing), `variant`, `animation`, `press`, `name`, `extension` для fallback/icon.

### data-*

`data-variant`, `data-animation`, `data-press`, `data-danger` (если добавлено в реализации File root).

### CSS variables

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--file-size-prop` | `size` | Сторона квадрата |
| `--file-size` | utility `file-size-*` | |
| `--file-length` | kit | calc размера |
| `--file-bg` | kit / variant | Фон |
| `--file-color` | kit | Текст |
| `--file-border` | kit | |
| `--file-radius` | kit | |
| `--file-outline` | kit | |
| `--file-shadow` | kit | |
| `--file-press` | utility / theme | Цвет press overlay |
| `--file-variant` | utilities | |
| `--file-animation` | utilities | |
| `--file-press` (utility token) | utilities | |

Не задавайте `--file-bg` на родительском layout.

### className layout-only

`File`: margin в списке. `File.View`: object-fit через attrs img.

## API

### File

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `as` | `ElementType` | `'div'` | |
| `ref` | `Ref<any>` | — | |
| `size` | `number` | `40` | |
| `variant` | `'primary'` \| `'secondary'` \| `'tertiary'` \| `'outline'` \| `'ghost'` | `'primary'` | |
| `animation` | `'none'` \| `'shimmer'` | `'none'` | |
| `press` | press enum \| `false` | `'none'` | |
| `isDisabled` | `boolean` | `false` | |
| `name` | `string` \| `null` | — | Имя файла |
| `extension` | `string` \| `null` | — | Расширение |
| `style` | `CSSProperties` | — | |
| `onPointerDown` | fn | — | |
| `className` | `string` | — | |
| `children` | `ReactNode` | View, Fallback, Icon |

### File.View

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | default `'img'` | |
| `src` | `string` \| `null` | |
| `onLoad` / `onError` | SyntheticEvent | |
| `style` / `className` | | |

### File.Fallback

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | default `'span'` | |
| `delayMs` | `number` | Задержка показа |
| `children` | `ReactNode` | Текст fallback |

### File.Icon

| Prop | Тип | Описание |
| --- | --- | --- |
| `className` | `string` | |
| `style` | `CSSProperties` | |

## Accessibility

У `File.View` задавайте осмысленный `alt` для информативных изображений; декоративные — `alt=''`. `isDisabled` должен блокировать клики по интерактивным обёрткам снаружи.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--file-bg' as string]: '#eee' }}>
  <File variant='primary' />
</div>
```

### Good

```tsx
<File variant='secondary' size={48} extension='png'><File.Icon /></File>
```


### View onError → Fallback

```tsx
'use client';

import { File } from '@mosuk/ui/components/File';

export default function Example() {
  return (
    <File size={40} variant='outline' extension='png'>
      <File.View src='/broken.png' />
      <File.Fallback>PNG</File.Fallback>
    </File>
  );
}

`extension` без точки: kit нормализует иконку по расширению.

Превью: задавайте width/height у View через attrs полиморфного `as`.
