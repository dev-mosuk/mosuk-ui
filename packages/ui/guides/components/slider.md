# Slider — agent guide

## Назначение

Число или range на шкале. Слоты: Value, Track, Indicator, Thumb, Steps.

## Import

```ts
import { Slider } from '@mosuk/ui/components/Slider';
```

## Анатомия

```tsx
<Slider defaultValue={40} className="w-64">
  <Slider.Value />
  <Slider.Track>
    <Slider.Indicator />
    <Slider.Thumb />
  </Slider.Track>
</Slider>
```

## Как собрать (агент)

1. `get_component_docs` slug `slider`.
2. `min`/`max`/`step`, `orientation`, `variant`, `size`.
3. Range: `defaultValue={[a,b]}` и два `Slider.Thumb`.

## Стили

`--slider-track`, `--slider-size-prop` — модуль. Нет `--slider-color` override с parent.

## Bad

```tsx
<Slider className="[--slider-track:gray]" />
```

## Good

```tsx
<Slider variant="outline" size={5} defaultValue={50} className="w-full max-w-md">
  <Slider.Value />
  <Slider.Track>
    <Slider.Indicator />
    <Slider.Thumb />
  </Slider.Track>
</Slider>
```

## Anti-patterns

- Выдуманные `color` props
- Пропуск Indicator на треке
- CellSlider для простой шкалы без поля