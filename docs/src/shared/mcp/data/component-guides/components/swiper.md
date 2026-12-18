# Swiper — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Swiper';
```

## Анатомия

```tsx
import { Swiper } from 'mosuk-ui/components/Swiper';

<Swiper>
  <Swiper.Slide />
  <Swiper.Hover />
  <Swiper.Navigation />
  <Swiper.Prev />
  <Swiper.Next />
</Swiper>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `swiper` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Swiper } from 'mosuk-ui/components/Swiper';
import { Keyboard, Mousewheel } from 'swiper/modules';

const slides = [
  { label: '1', tone: 'bg-zinc-200' },
  { label: '2', tone: 'bg-zinc-300' },
  { label: '3', tone: 'bg-zinc-400' },
] as const;

export default function Example() {
  return (
    <Swiper
      modules={[Mousewheel, Keyboard]}
      spaceBetween={4}
      className={classNames(
        'overflow-hidden',
        'aspect-3/4',
        'w-full max-w-sm',
        'rounded-xl',
      )}
    >
      {slides.map((slide, index) => (
        <Swiper.Slide key={index}>
          <div
            className={classNames(
              'flex items-center justify-center',
              'w-full h-full',
              'min-h-80',
              slide.tone,
            )}
          >
            {slide.label}
          </div>
        </Swiper.Slide>
      ))}
      <Swiper.Hover />
      <Swiper.Navigation />
    </Swiper>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- —
