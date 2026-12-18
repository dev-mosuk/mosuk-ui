# ColorPicker — agent guide

## Назначение

Контролируемый `Color`, триггер + popover. Реэкспорт: `parseColor`, `getColorChannels`.

## Import

```ts
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';
```

## Анатомия

```tsx
<ColorPicker value={color} onChange={setColor}>
  <ColorPicker.Trigger aria-label='Цвет'>…</ColorPicker.Trigger>
  <ColorPicker.Popover>…</ColorPicker.Popover>
</ColorPicker>
```

## Как собрать (агент)

1. `get_component_docs` slug `color-picker`.
2. Панель: `ColorArea`, `ColorSlider`, при необходимости `ColorField`.
3. `aria-label` на Trigger без видимого текста.
4. Тема popover: токены `--color-picker-popover-*` на `:root`, не inline на Root.

## Встроенные стили

Popover: `--color-picker-popover-bg`, `-color`, `-border`, `-radius`, `-shadow` (см. overview). Trigger прозрачный by design.

## Пример

Полный код: `components/ColorPicker/demo/main.md`.

```tsx
<ColorPicker value={color} onChange={setColor}>
  <ColorPicker.Trigger aria-label='Выбор цвета'>
    <ColorSwatch color={color} size='lg' />
  </ColorPicker.Trigger>
  <ColorPicker.Popover>{/* Area + Slider */}</ColorPicker.Popover>
</ColorPicker>
```

## Anti-patterns

- Своя `<button>` вместо `ColorPicker.Trigger`
- `style={{ ['--color-picker-popover-bg']: … }}` на ColorPicker root
- State только в swatch без `value`/`onChange` на picker

## Соседи

- `color-area`, `color-slider`, `color-field`, `color-swatch`