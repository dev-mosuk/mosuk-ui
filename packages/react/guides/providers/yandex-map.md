# YandexMap — agent guide (provider)

## Назначение

Подключение Yandex Maps JS API: loader, context, hooks для карт в приложении.

## Import

```ts
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';
```

Дока: `dist/docs/providers/YandexMap.md`. Block: `blocks/yandex-map.md`.

## Анатомия

```tsx
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

<YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_KEY!}>
  {children}
</YandexMapProvider>
```

## Как собрать (агент)

1. Provider один раз; apiKey из env приложения.
2. Карта на странице — через block `YandexMap` или docs patterns, не сырой `ymaps` вне kit.
3. SSR: соблюдайте client-only границы из docs.

## Встроенные стили / children

Container height задавайте layout-классом на host карты, не глобальными map CSS vars.

## Пример

```tsx
'use client';

import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export function MapShell({ children }: { children: React.ReactNode }) {
  return <YandexMapProvider apiKey="">{children}</YandexMapProvider>;
}
```

## Anti-patterns

- Двойная загрузка скрипта maps
- apiKey в репозитории
- Импорт `providers/yandex-map` kebab в новом коде

## Соседи

- `blocks/yandex-map`