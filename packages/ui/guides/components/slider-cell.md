# SliderCell (CellSlider) — agent guide

## Назначение

Слайдер в ячейке: Label, Value, Track. Экспорт **`CellSlider`** из `@mosuk/ui/components/SliderCell`.

## Import

```ts
import { CellSlider } from '@mosuk/ui/components/SliderCell';
```

## Анатомия

```tsx
<CellSlider defaultValue={55} className="w-72">
  <CellSlider.Label>Яркость</CellSlider.Label>
  <CellSlider.Value />
  <CellSlider.Track>
    <CellSlider.Indicator />
    <CellSlider.Thumb />
  </CellSlider.Track>
</CellSlider>
```

## Как собрать (агент)

1. `get_component_docs` slug `slider-cell`.
2. `variant`, `size`, `isDisabled` на корне.
3. Не импортировать несуществующий `SliderCell` symbol.

## Стили

`--cell-slider-bg`, `--cell-slider-fill`, … — только модуль. Parent overrides запрещены.

## Bad

```tsx
import { SliderCell } from '@mosuk/ui/components/SliderCell';
```

## Good

```tsx
<CellSlider variant="secondary" size={9}>...</CellSlider>
```

## Anti-patterns

- Имя `SliderCell` в import
- `--cell-slider-fill` на div-обёртке
- Обычный Slider без Label/Value когда нужна ячейка