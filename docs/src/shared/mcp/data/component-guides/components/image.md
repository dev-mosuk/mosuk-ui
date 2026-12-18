# Image — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Image';
```

## Анатомия

```tsx
import { Image } from 'mosuk-ui/components/Image';

<Image>
  <Image.View />
  <Image.Fallback />
  <Image.Dots />
</Image>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `image` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Image } from 'mosuk-ui/components/Image';

export default function Example() {
  return (
    <Image size={32}>
      <Image.View src='/static/logo/icon-512x512.png' alt='Логотип' />
      <Image.Fallback>IMG</Image.Fallback>
      <Image.Dots />
    </Image>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/video` → `mosuk-ui/components/video`
