# YandexMap — agent guide

## Назначение

Составной блок страницы из `blocks/`. Часто нужен Provider из `providers/`.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/blocks/YandexMap';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `blocks` slug `yandex-map` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. Styling host: `get_component_docs` и `dist/docs/.../overview.md` § Styling; `className` — только layout, без CSS vars на родителе.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export default function Example() {
  return (
    <YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY!}>
      <YandexMap location={{ center: [37.617644, 55.755819], zoom: 12 }}>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
        <YandexMap.Controls.Zoom.Plus />
        <YandexMap.Controls.Zoom.Minus />
        <YandexMap.Marker coordinates={[37.617644, 55.755819]} />
      </YandexMap>
    </YandexMapProvider>
  );
}
```

## Anti-patterns

- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `providers/yandex-map` → `@mosuk/ui/providers/yandex-map`
