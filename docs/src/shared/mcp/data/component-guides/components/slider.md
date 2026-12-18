# Slider — agent guide

## Назначение

Кликабельный control: кнопка, переключатель, слайдер. Бери kit, не `<button className={...}>` с нуля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Slider';
```

## Анатомия

```tsx
import { Slider } from 'mosuk-ui/components/Slider';

<Slider>
  <Slider.Value />
  <Slider.Track>
    <Slider.Indicator />
    <Slider.Steps />
    <Slider.Thumb />
  </Slider.Track>
</Slider>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `slider` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Slider } from 'mosuk-ui/components/Slider';

export default function Example() {
  return (
    <Slider defaultValue={40} className={classNames('w-64')}>
      <Slider.Value />
      <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
    </Slider>
  );
}
```

## Anti-patterns

- Typography внутри кнопки
- shrink-0 на каждой иконке
- text-zinc-* вместо variant
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/slider-cell` → `mosuk-ui/components/slider-cell`
