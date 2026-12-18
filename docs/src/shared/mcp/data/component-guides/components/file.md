# File — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/File';
```

## Анатомия

```tsx
import { File } from 'mosuk-ui/components/File';

<File>
  <File.View />
  <File.Fallback>
    <File.Icon />
  </File.Fallback>
</File>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `file` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
const previewUrl = '/static/logo/icon-512x512.png';

import { File } from 'mosuk-ui/components/File';

export default function Example() {
  return (
    <File size={12} name='report.pdf' extension='pdf'>
      <File.View src={previewUrl} alt='report' />
      <File.Fallback>
        <File.Icon />
      </File.Fallback>
    </File>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/upload` → `mosuk-ui/components/upload`
