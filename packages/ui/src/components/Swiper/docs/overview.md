# Swiper

Обёртка над swiper/react с kit-навигацией: `Swiper.Slide`, `Swiper.Prev` / `Next`, `Swiper.Navigation`, `Swiper.Hover`.

Импорт: `import { Swiper } from '@mosuk/ui/components/Swiper';`  
Legacy (deprecated): `@mosuk/ui/components/swiper`.

Также реэкспорт: `useSwiper`, `useSwiperSlide` из `swiper/react`.

## Когда использовать

- Карусель изображений, onboarding, горизонтальные ленты карточек.
- Кастомные стрелки и точки через compound-parts.
- Overflow visible/hidden через prop `overflow`.

## Anatomy

```tsx
<Swiper>
  <Swiper.Slide>…</Swiper.Slide>
  <Swiper.Hover>
    <Swiper.Prev />
    <Swiper.Next />
  </Swiper.Hover>
  <Swiper.Navigation>
    <Swiper.Navigation.Dot />
  </Swiper.Navigation>
</Swiper>
```

## Usage

```tsx
import { Swiper } from '@mosuk/ui/components/Swiper';
import { Keyboard, Mousewheel } from 'swiper/modules';

export function Gallery({ slides }: { slides: string[] }) {
  return (
    <Swiper modules={[Keyboard, Mousewheel]} spaceBetween={8} keyboard={{ enabled: true }}>
      {slides.map((src) => (
        <Swiper.Slide key={src}>
          <img src={src} alt="" className="w-full object-cover" />
        </Swiper.Slide>
      ))}
      <Swiper.Prev />
      <Swiper.Next />
    </Swiper>
  );
}
```

## Examples

### Точки навигации

```tsx
import { Swiper } from '@mosuk/ui/components/Swiper';

export function WithDots() {
  return (
    <Swiper slidesPerView={1}>
      <Swiper.Slide>1</Swiper.Slide>
      <Swiper.Slide>2</Swiper.Slide>
      <Swiper.Navigation>
        <Swiper.Navigation.Dot />
      </Swiper.Navigation>
    </Swiper>
  );
}
```

### Overflow visible

```tsx
import { Swiper } from '@mosuk/ui/components/Swiper';

export function PeekSlides() {
  return (
    <Swiper overflow="visible" slidesPerView={1.2} centeredSlides>
      <Swiper.Slide>A</Swiper.Slide>
      <Swiper.Slide>B</Swiper.Slide>
    </Swiper>
  );
}
```

### Hover-стрелки

```tsx
import { Swiper } from '@mosuk/ui/components/Swiper';

export function HoverNav() {
  return (
    <Swiper>
      <Swiper.Slide>Кадр</Swiper.Slide>
      <Swiper.Hover>
        <Swiper.Prev />
        <Swiper.Next />
      </Swiper.Hover>
    </Swiper>
  );
}
```

### Сброс неактивных слайдов

```tsx
import { Swiper } from '@mosuk/ui/components/Swiper';

export function ResetInactive() {
  return (
    <Swiper isResetInactive resetInactiveTimeout={300}>
      <Swiper.Slide>Видео 1</Swiper.Slide>
      <Swiper.Slide>Видео 2</Swiper.Slide>
    </Swiper>
  );
}
```

### Вертикальная ориентация Navigation

```tsx
import { Swiper } from '@mosuk/ui/components/Swiper';

export function VerticalNav() {
  return (
    <Swiper direction="vertical">
      <Swiper.Slide>1</Swiper.Slide>
      <Swiper.Navigation orientation="vertical">
        <Swiper.Navigation.Dot />
      </Swiper.Navigation>
    </Swiper>
  );
}
```

## Styling

### Props

`overflow`, `isResetInactive`, `resetInactiveTimeout` — расширения kit. Остальное — API swiper.

### data-*

| Элемент | Атрибуты |
| --- | --- |
| Swiper | `data-overflow` |
| Navigation | `data-orientation` |
| Prev/Next | `data-disabled`, `data-locked` |
| Navigation.Dot | `data-active` |

### CSS variables

| Переменная | Кто задаёт |
| --- | --- |
| `--swiper-overflow` | utilities |
| `--swiper-navigation-orientation` | utilities |
| `--swiper-nav-size`, `--swiper-nav-color`, `--swiper-nav-background*` | module |
| `--swiper-pagination-*` | module |

Не задавайте `--swiper-nav-color` на родителе страницы.

### className

На `Swiper` — размеры viewport (`aspect-*`, `max-w-*`).

Модули swiper (`Keyboard`, `Mousewheel`, …) передавайте через prop `modules` как в swiper/react.

## API

### Swiper

| Prop | Тип |
| --- | --- |
| `overflow` | enum SwiperOverflow |
| `isResetInactive` | `boolean` |
| `resetInactiveTimeout` | `number` |
| … | props `swiper/react` Swiper |

### Swiper.Slide / Prev / Next / Hover / Navigation / Navigation.Dot

См. типы в `@mosuk/ui/components/Swiper` namespace.

## Accessibility

- Prev/Next: кнопки с disabled-состоянием (`data-disabled`); задайте `aria-label`.
- Клавиатура: подключите модуль `Keyboard` при необходимости.
- Не autoplay без паузы и уважения `prefers-reduced-motion`.
- Точки `Navigation.Dot` не заменяют текстовое описание текущего слайда, если слайды не дублируют заголовки.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--swiper-nav-color' as string]: '#fff' }}>
  <Swiper />
</div>
```

### Good

```tsx
<Swiper className="…">…</Swiper>
```

### Bad

```tsx
<div className="flex overflow-x-auto">
  {items.map(...)}
</div>
```

### Good

```tsx
<Swiper slidesPerView="auto">…</Swiper>
```

Подключайте только нужные модули swiper — лишние увеличивают бандл без пользы.