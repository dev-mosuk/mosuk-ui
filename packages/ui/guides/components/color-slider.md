# ColorSlider — agent guide

## Назначение

Слайдер одного цветового канала. Сборка: `Track` + `Thumb`, опционально `Output`.

## Import

```ts
import { ColorSlider } from '@mosuk/ui/components/ColorSlider';
```

## Анатомия

```tsx
<ColorSlider channel='hue'>
  <ColorSlider.Track>
    <ColorSlider.Thumb />
  </ColorSlider.Track>
</ColorSlider>
```

## Как собрать (агент)

1. `get_component_docs` slug `color-slider`.
2. `channel` обязателен; `colorSpace` при неоднозначности.
3. Внутри `ColorPicker` для общего `Color` state.
4. Градиент — только `ColorSlider.Track` (`--track-start-color`, `--track-end-color`).

## Встроенные стили

`orientation` → `data-orientation`. Не задавай `--track-*` на родителе ColorSlider.

## Пример

```tsx
<ColorPicker value={color} onChange={setColor}>
  <ColorSlider channel='alpha' className='w-64'>
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</ColorPicker>
```

## Anti-patterns

- Кастомный div-track вместо `ColorSlider.Track`
- Slider без `Thumb`
- `--track-end-color` в style родителя

## Соседи

- `color-area` — 2D
- `color-picker` — контекст значения