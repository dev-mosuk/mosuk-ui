# Video — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Video';
```

## Анатомия

```tsx
import { Video } from 'mosuk-ui/components/Video';

<Video />
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `video` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Video } from 'mosuk-ui/components/Video';

export default function Example() {
  return (
      <Video className={classNames('w-full max-w-md', 'rounded-2xl', 'overflow-hidden')}>
        <Video.Video
          controls
          poster='/static/logo/icon-512x512.png'
          className={classNames('w-full')}
        />
      </Video>
  );
};
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/image` → `mosuk-ui/components/image`
