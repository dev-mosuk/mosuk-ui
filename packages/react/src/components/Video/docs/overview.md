# Video

Стилизованный `<video>` с рамкой, скруглением и фоном placeholder из kit.

Импорт: `import { Video } from '@mosuk/ui/components/Video';`  
Legacy (deprecated): `@mosuk/ui/components/video`.

## Когда использовать

- Встраивание ролика в карточку, статью, hero без кастомного плеера.
- Нативные controls браузера (`controls`) и постер (`poster`).
- Responsive-вёрстка: `className` для ширины, kit — радиус и border.

Не дублируйте обёртку — используйте `Video` вместо голого `<video className="rounded-…">` с теми же токенами.

## Anatomy

```tsx
<Video />
```

## Usage

Принимает стандартные атрибуты `HTMLVideoElement`.

```tsx
import { Video } from '@mosuk/ui/components/Video';

export function ProductClip() {
  return (
    <Video
      className="w-full max-w-xl"
      controls
      poster="/posters/demo.jpg"
      src="/media/demo.mp4"
    >
      Ваш браузер не поддерживает видео.
    </Video>
  );
}
```

## Examples

### С постером и подписью

```tsx
import { Video } from '@mosuk/ui/components/Video';

export function WithPoster() {
  return (
    <figure className="flex flex-col gap-2">
      <Video controls poster="/cover.jpg" src="/clip.webm" />
      <figcaption className="text-sm text-zinc-500">Демо продукта</figcaption>
    </figure>
  );
}
```

### Несколько источников

```tsx
import { Video } from '@mosuk/ui/components/Video';

export function MultiSource() {
  return (
    <Video controls className="w-full">
      <source src="/a.mp4" type="video/mp4" />
      <source src="/a.webm" type="video/webm" />
    </Video>
  );
}
```

### Автовоспроизведение (осторожно)

```tsx
import { Video } from '@mosuk/ui/components/Video';

export function MutedLoop() {
  return (
    <Video
      muted
      loop
      playsInline
      autoPlay
      className="w-full aspect-video object-cover"
      src="/bg.mp4"
    />
  );
}
```

## Styling

### Props vs className

Визуальная рамка — CSS модуля (`--video-*`). Ширина/аспект — `className` на элементе.

### data-*

Нет публичных `data-*` у host.

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--video-bg` | module CSS |
| `--video-border` | module CSS |
| `--video-radius` | module CSS |
| `--video-shadow` | module CSS |

Не переопределяйте `--video-radius` на родителе — только `className` на `Video`.

### className

`w-full`, `aspect-video`, `object-cover` — типичный layout.

## API

### Video

Все стандартные props `HTMLVideoElement` (`src`, `controls`, `poster`, `autoPlay`, `muted`, `loop`, `playsInline`, `className`, …).

## Accessibility

- Не autoplay со звуком; для фонового видео — `muted` + `playsInline`.
- Добавьте текстовую альтернативу (подпись, транскрипт) рядом с плеером.
- `controls` оставляйте для пользовательского управления, если нет кастомного UI.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--video-radius' as string]: '0px' }}>
  <Video src="/a.mp4" />
</div>
```

### Good

```tsx
<Video className="rounded-none" src="/a.mp4" />
```

### Bad

```tsx
<video className="border-2 border-zinc-200 rounded-2xl shadow-sm" src="/a.mp4" />
```

### Good

```tsx
<Video src="/a.mp4" controls />
```