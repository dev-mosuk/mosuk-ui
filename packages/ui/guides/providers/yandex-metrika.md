# YandexMetrika — agent guide (provider)

## Назначение

Подключение счётчика Яндекс.Метрики на клиенте (инициализация, SPA hits).

## Import

```ts
import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';
```

Дока: `dist/docs/providers/YandexMetrika.md`.

## Анатомия

```tsx
import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';

<YandexMetrikaProvider counterId={Number(process.env.NEXT_PUBLIC_METRIKA_ID)}>
  {children}
</YandexMetrikaProvider>
```

## Как собрать (агент)

1. Provider в root client layout; counterId из env.
2. Не дублируйте `<script>` Метрики вручную, если Provider уже смонтирован.
3. События — через API docs provider/hooks при наличии.

## Встроенные стили / children

Provider не рендерит UI; children без изменений. Не оборачивайте в лишний `display:none` div.

## Пример

```tsx
'use client';

import { YandexMetrikaProvider } from '@mosuk/ui/providers/YandexMetrika';

export function AnalyticsRoot({ children }: { children: React.ReactNode }) {
  return (
    <YandexMetrikaProvider counterId={0}>{children}</YandexMetrikaProvider>
  );
}
```

## Anti-patterns

- Два счётчика (kit + кастомный snippet)
- counterId в исходниках
- Provider под SSR без `'use client'` boundary

## Соседи

- app router analytics patterns (next-js MCP)