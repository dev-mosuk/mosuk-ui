# ColorSwatchPicker — agent guide

## Назначение

Выбор цвета из фиксированного списка. Item + Swatch + Indicator.

## Import

```ts
import { ColorSwatchPicker } from '@mosuk/ui/components/ColorSwatchPicker';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
```

## Анатомия

```tsx
<ColorSwatchPicker value={color} onChange={setColor} aria-label='Палитра'>
  <ColorSwatchPicker.Item color={parseColor(hex)}>
    <ColorSwatchPicker.Swatch />
    <ColorSwatchPicker.Indicator />
  </ColorSwatchPicker.Item>
</ColorSwatchPicker>
```

## Как собрать (агент)

1. `get_component_docs` slug `color-swatch-picker`.
2. `layout`, `size`, `variant` на корне picker.
3. `--color-swatch-current` на Item задаёт kit; не с родителя.
4. Children picker — только `Item`, не голый `ColorSwatch`.

## Встроенные стили

`data-layout`, `data-size`, `data-variant` на корне; `data-selected` на Item.

## Пример

См. `ColorSwatchPicker/demo/main.md`.

## Anti-patterns

- `ColorSwatch` напрямую внутри picker без `Item`
- Кнопки с `backgroundColor` вместо Item
- Палитра без `aria-label`

## Соседи

- `color-picker` — произвольный цвет
- `color-swatch` — только отображение