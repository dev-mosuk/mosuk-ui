# ColorSwatch — agent guide

## Назначение

Превью `Color`. Размер и форма — пропы `size`, `shape`.

## Import

```ts
import { ColorSwatch } from '@mosuk/ui/components/ColorSwatch';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
```

## Анатомия

```tsx
<ColorSwatch color={parseColor('#3b82f6')} size='md' shape='circle' />
```

## Как собрать (агент)

1. `get_component_docs` slug `color-swatch`.
2. `color` обязателен (`Color`); создавай через `parseColor`.
3. Не задавай `--color-swatch-current` снаружи.
4. Палитра пресетов — `ColorSwatchPicker`, не ряд кнопок.

## Встроенные стили

`data-size`, `data-shape`. `--color-swatch-current` задаёт kit в `style` корня.

## Пример

```tsx
<ColorPicker.Trigger aria-label='Цвет'>
  <ColorSwatch color={color} size='lg' />
</ColorPicker.Trigger>
```

## Anti-patterns

- `className='size-4 rounded-full'` вместо `size` / `shape`
- Родительский `style` с `--color-swatch-current`
- `color='#hex'` строка вместо `parseColor` / `Color`

## Соседи

- `color-field`, `color-picker`, `color-swatch-picker`