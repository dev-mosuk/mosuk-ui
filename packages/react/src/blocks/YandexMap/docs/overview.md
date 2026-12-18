# YandexMap

Import: `@mosuk/ui/blocks/YandexMap`

Legacy (deprecated): `@mosuk/ui/blocks/yandex-map` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';
```

## Когда использовать

- Интерактивная карта на базе Yandex Maps API v3 в React.
- Нужны слои схемы, объектов, маркеры, кастомные feature и зум-контролы kit.
- Уже подключён `YandexMapProvider` с `apiKey`.

## Anatomy

```tsx
<YandexMapProvider apiKey={apiKey}>
  <YandexMap location={{ center: [lon, lat], zoom: 12 }}>
    <YandexMap.Default.Scheme.Layer />
    <YandexMap.Default.Features.Layer />
    <YandexMap.Controls.Zoom.Plus />
    <YandexMap.Controls.Zoom.Minus />
    <YandexMap.Marker coordinates={[lon, lat]} />
    <YandexMap.Feature /* геометрия */ />
  </YandexMap>
</YandexMapProvider>
```

| Слот | Роль |
| --- | --- |
| `YandexMap` | Корень `YMap`, props из `@yandex/ymaps3-types`. |
| `Default.Scheme.Layer` | Базовая схема. |
| `Default.Features.Layer` | Слой объектов. |
| `Controls.Zoom.Plus` / `Minus` | Кнопки зума. |
| `Marker` | Маркер с children (HTML). |
| `Feature` | Гео-фича API v3. |

## Usage

`YandexMap` расширяет `YMapProps` (location, camera, behaviors и т.д.). Дочерние компоненты ждут `api` из провайдера.

```tsx
'use client';

import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export function StoreMap() {
  const center: [number, number] = [37.62, 55.75];

  return (
    <YandexMapProvider apiKey={process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY!}>
      <YandexMap location={{ center, zoom: 13 }} className='h-80 w-full rounded-xl'>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
        <YandexMap.Marker coordinates={center}>
          <p className='rounded bg-white px-2 py-1 text-sm shadow'>Мы здесь</p>
        </YandexMap.Marker>
      </YandexMap>
    </YandexMapProvider>
  );
}
```

## Examples

### Минимальная карта

```tsx
'use client';

import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export function MinimalMap({ apiKey }: { apiKey: string }) {
  return (
    <YandexMapProvider apiKey={apiKey}>
      <YandexMap location={{ center: [37.617644, 55.755819], zoom: 10 }} />
    </YandexMapProvider>
  );
}
```

### С контролами зума

```tsx
'use client';

import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

export function ZoomableMap({ apiKey }: { apiKey: string }) {
  return (
    <YandexMapProvider apiKey={apiKey}>
      <YandexMap location={{ center: [30.32, 59.93], zoom: 11 }} className='h-96 w-full'>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
        <YandexMap.Controls.Zoom.Plus />
        <YandexMap.Controls.Zoom.Minus />
      </YandexMap>
    </YandexMapProvider>
  );
}
```

### Несколько маркеров

```tsx
'use client';

import { YandexMap } from '@mosuk/ui/blocks/YandexMap';
import { YandexMapProvider } from '@mosuk/ui/providers/YandexMap';

const points: [number, number][] = [
  [37.61, 55.75],
  [37.62, 55.76],
];

export function MultiMarker({ apiKey }: { apiKey: string }) {
  return (
    <YandexMapProvider apiKey={apiKey}>
      <YandexMap location={{ center: points[0], zoom: 12 }} className='h-80 w-full'>
        <YandexMap.Default.Scheme.Layer />
        <YandexMap.Default.Features.Layer />
        {points.map((coordinates, index) => (
          <YandexMap.Marker key={index} coordinates={coordinates} />
        ))}
      </YandexMap>
    </YandexMapProvider>
  );
}
```

## Styling

**Props:** `className` на `YandexMap` и слотах; остальные — по `YMapProps` / `YMapMarkerProps` из ymaps3.

**data-\*:** задаёт SDK карт; kit добавляет класс `mosuk-yandex-map` на корень (см. styles module).

**CSS:** в `styles.module.css` block — layout host; публичных `@utility` для карты нет (файл utilities пустой-заглушка). Размер карты задавайте через `className` (`h-*`, `w-full`).

## API

### `YandexMap`

Наследует `YMapProps` из `@yandex/ymaps3-types` + `children`, `className`.

Типичные поля `YMapProps`: `location`, `camera`, `mode`, `behaviors`, `restrictMapArea`, и др. — см. типы ymaps3.

### `YandexMap.Marker`

`YandexMapMarkerProps` extends `YMapMarkerProps` + `children`.

### Слои и контролы

Props соответствуют react-обёрткам ymaps3 для Scheme/Features/Zoom (см. `component.interface.ts` каждого слота).

## Accessibility

- Дублируйте адрес и контакты текстом вне карты.
- HTML внутри `Marker` должен быть читаемым (контраст подписи на фоне карты).
- Кнопки зума — нативные кнопки kit; не удаляйте focus outline без замены.

## Anti-patterns

### Плохо: карта без Provider

```tsx
<YandexMap location={...} />
```

### Хорошо

`YandexMapProvider` выше.

### Плохо: утечка apiKey в git

### Хорошо

`NEXT_PUBLIC_YANDEX_MAPS_API_KEY` в env.

### Плохо: ожидать SSR-рендера тайлов

Карта клиентская (`'use client'`).

### Хорошо

Skeleton до гидратации, карта после.