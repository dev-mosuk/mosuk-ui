# YandexMapProvider

Import: `@mosuk/ui/providers/YandexMap`

Legacy (deprecated): `@mosuk/ui/providers/yandex-map` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
```

## Когда использовать

- На странице нужен блок `YandexMap` или его compound-слоты.
- Требуется загрузить API Яндекс.Карт 3 и отдать reactified `ymaps3` в контекст.
- Нужны состояния `isLoading` и `error` до готовности API.

Без провайдера компоненты карты не получат `api` и останутся пустыми.

## Как подключить

1. Оберните дерево с картой в `YandexMapProvider` с `apiKey`.
2. Внутри рендерите `YandexMap` из `@mosuk/ui/blocks/YandexMap`.
3. Не импортируйте `YandexMapContext` — контекст используется только внутри block.

```tsx
'use client';

import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';

export function MapPage() {
  return (
    <YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY!}>
      <YandexMap location={{ center: [37.617644, 55.755819], zoom: 12 }}>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
      </YandexMap>
    </YandexMapProvider>
  );
}
```

## Usage

Провайдер асинхронно инициализирует SDK, кладёт в контекст `{ api, isLoading, error }`. Дочерние слои карты читают контекст и рендерят YMap-примитивы только когда `api` готов.

## Examples

### Карта с маркером и зумом

```tsx
'use client';

import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';

export function OfficeMap() {
  const center: [number, number] = [37.617644, 55.755819];

  return (
    <YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY!}>
      <YandexMap location={{ center, zoom: 14 }} className='h-96 w-full'>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
        <YandexMap.Controls.Zoom.Plus />
        <YandexMap.Controls.Zoom.Minus />
        <YandexMap.Marker coordinates={center} />
      </YandexMap>
    </YandexMapProvider>
  );
}
```

### Обработка загрузки (вне block)

```tsx
'use client';

import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

// состояние loading/error доступно внутри block-компонентов через контекст;
// на уровне страницы показывайте Skeleton, пока apiKey пуст:
export function SafeMap({ apiKey }: { apiKey?: string }) {
  if (!apiKey) return <p>Добавьте ключ API</p>;

  return (
    <YandexMapProvider apiKey={apiKey}>
      {/* YandexMap… */}
    </YandexMapProvider>
  );
}
```

## Styling

Собственных CSS-файлов у провайдера нет; размеры карты задавайте на `YandexMap` (`className`, height).

## API

### `YandexMapProvider`

| Prop | Тип | Описание |
| --- | --- | --- |
| `apiKey` | `string` | Ключ JavaScript API Яндекс.Карт. |
| `children` | `ReactNode` | Обычно `YandexMap` и слоты. |

### Контекст (внутренний для block)

| Поле | Тип |
| --- | --- |
| `api` | `ReactifiedModule<typeof ymaps3> \| null` |
| `isLoading` | `boolean` |
| `error` | `string \| null` |

Публичного хука нет — используйте props block-компонентов.

## Accessibility

- Карта должна иметь текстовую альтернативу или ссылку на адрес вне интерактивного canvas.
- Контролы зума из block должны быть кнопками с доступными именами (см. доку block).
- Не полагайтесь только на цвет маркеров для смысла.

## Anti-patterns

### Плохо: `YandexMap` без провайдера

### Хорошо

`YandexMapProvider` выше по дереву.

### Плохо: хардкод apiKey в репозитории

### Хорошо

Переменная окружения `NEXT_PUBLIC_*`.

### Плохо: импорт `@yandex/ymaps3` напрямую в приложении

Дублирует инициализацию kit.

### Хорошо

Провайдер + block.