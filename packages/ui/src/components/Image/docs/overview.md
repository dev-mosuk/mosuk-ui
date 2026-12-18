# Image

Контейнер изображения с loader, cross-fade и fallback. Слоты: `Image.Loader`, `Image.View`, `Image.Fallback`.

Импорт: `import { Image } from '@mosuk/ui/components/Image';`  
Legacy (deprecated): `@mosuk/ui/components/image`.

## Когда использовать

- Карточки товаров, галереи, превью с скелетоном загрузки.
- Blur-up / progressive через `Image.Loader` + `Image.View`.
- Плейсхолдер при ошибке — `Image.Fallback`.

## Anatomy

```tsx
<Image>
  <Image.Loader src="…" />
  <Image.View src="…" alt="…" />
  <Image.Fallback />
</Image>
```

## Usage

```tsx
import { Image } from '@mosuk/ui/components/Image';

export function ProductImage({ src, title }: { src: string; title: string }) {
  return (
    <Image size={48} variant="secondary" isLoading={!src}>
      <Image.Loader src={src} />
      <Image.View src={src} alt={title} loading="lazy" />
      <Image.Fallback>Нет фото</Image.Fallback>
    </Image>
  );
}
```

## Examples

### Варианты рамки

```tsx
import { Image } from '@mosuk/ui/components/Image';

export function OutlineImage() {
  return (
    <Image variant="outline" size={40}>
      <Image.View src="/p.jpg" alt="Товар" />
      <Image.Fallback />
    </Image>
  );
}
```

### Shimmer при загрузке

```tsx
import { Image } from '@mosuk/ui/components/Image';

export function ShimmerCard() {
  return (
    <Image animation="shimmer" isLoading>
      <Image.View src="/slow.jpg" alt="" />
      <Image.Fallback />
    </Image>
  );
}
```

### Press и disabled

```tsx
import { Image } from '@mosuk/ui/components/Image';

export function ClickablePreview({ onOpen }: { onOpen: () => void }) {
  return (
    <Image press="scale" as="button" type="button" onClick={onOpen}>
      <Image.View src="/thumb.jpg" alt="Открыть" />
      <Image.Fallback />
    </Image>
  );
}
```

### Только fallback

```tsx
import { Image } from '@mosuk/ui/components/Image';

export function EmptyImage() {
  return (
    <Image size={32}>
      <Image.Fallback>—</Image.Fallback>
    </Image>
  );
}
```

### Lazy loading

```tsx
import { Image } from '@mosuk/ui/components/Image';

export function LazyThumb({ src, alt }: { src: string; alt: string }) {
  return (
    <Image size={32}>
      <Image.View src={src} alt={alt} loading="lazy" />
      <Image.Fallback />
    </Image>
  );
}
```

### Primary с тенью по умолчанию

```tsx
import { Image } from '@mosuk/ui/components/Image';

export function PrimaryCard() {
  return (
    <Image variant="primary" size={56} press="highlight">
      <Image.View src="/hero.jpg" alt="Hero" fetchPriority="high" />
      <Image.Fallback />
    </Image>
  );
}
```

## Styling

### Props

`size`, `variant`, `animation`, `press`, `isLoading`, `isDisabled` на host.

### data-*

| Элемент | Атрибуты |
| --- | --- |
| Image | `data-variant`, `data-size`, `data-animation`, `data-press`, `data-disabled` |
| Image.View | `data-shown`, `data-instant` |
| Image.Loader | `data-ready` |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--image-size-prop` | prop `size` |
| `--image-size`, `--image-variant`, `--image-animation`, `--image-press-mode` | utilities |
| `--image-bg`, `--image-border`, `--image-radius`, `--image-shadow`, `--image-icon-color`, `--image-dots-color`, `--image-press` | module |
| `--press-*` | press |

Не задавайте `--image-bg` на родителе.

### className

Размеры в сетке; aspect — на обёртке снаружи при необходимости.

`Image.Loader` и `Image.View` должны ссылаться на согласованные `src`, иначе cross-fade не сработает.

## API

### Image

| Prop | Тип |
| --- | --- |
| `size` | `number` |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'outline' \| 'transparent'` (default `'primary'`) |
| `animation` | `'none' \| 'shimmer'` |
| `press` | `'none' \| 'scale' \| … \| false` |
| `isLoading` | `boolean` |
| `isDisabled` | `boolean` |
| `as` | `ElementType` (default `'div'`) |
| `children` | Loader, View, Fallback |

### Image.View

| Prop | Тип |
| --- | --- |
| `src` | `string \| null` |
| `alt` | string |
| `loading`, `fetchPriority` | как у `img` |

### Image.Loader / Image.Fallback

См. типы `Image.Loader.Props`, `Image.Fallback.Props`.

## Accessibility

- `Image.View`: корректный `alt`; декоративное — `alt=""`.
- Кнопка-превью: `as="button"` + видимая подпись или `aria-label`.
- `isLoading`: не блокируйте объявление fallback-текста screen reader.
- При `as="button"` добавьте доступное имя, если внутри только изображение без текста.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--image-radius' as string]: '0' }}>
  <Image />
</div>
```

### Good

```tsx
    <Image variant="transparent" />
```

### Bad

```tsx
<Image>
  <img src="/a.jpg" />
</Image>
```

### Good

```tsx
<Image>
  <Image.View src="/a.jpg" alt="Описание" />
</Image>
```

Для иконок без фото достаточно `Image.Fallback` без `View`.

`size` задаёт квадрат контейнера; `className` на `Image.View` — для `object-cover`.

При ошибке загрузки показывается `Image.Fallback`, если он передан в children.