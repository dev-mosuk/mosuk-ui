# ColorArea — agent guide

## Назначение

2D-плоскость выбора цвета (пара каналов) внутри RAC-контекста. Всегда с `ColorArea.Thumb`.

## Import

```ts
import { ColorArea } from '@mosuk/ui/components/ColorArea';
```

## Анатомия

```tsx
<ColorPicker value={color} onChange={setColor}>
  <ColorArea>
    <ColorArea.Thumb />
  </ColorArea>
</ColorPicker>
```

## Как собрать (агент)

1. `get_component_docs` slug `color-area` — Props и Examples.
2. Оборачивай в `ColorPicker` (или RAC ColorPicker) с `value` / `onChange`.
3. Размер плоскости — `className` (`h-*`, `w-*`), не выдуманные CSS vars градиента.
4. `isShowDots` — декоративная сетка; по умолчанию `false`.

## Встроенные стили

Kit задаёт `--color-area-background` и `--color-area-thumb-color` в `style` частей. **Не** прокидывай `--color-area-*` с родителя.

| Prop | Вместо |
| --- | --- |
| `isShowDots` | псевдо-сетка в CSS |
| `className` | произвольный `background` на div |

## Пример

```tsx
import { ColorArea } from '@mosuk/ui/components/ColorArea';
import { ColorPicker, parseColor } from '@mosuk/ui/components/ColorPicker';

<ColorPicker defaultValue={parseColor('hsl(220, 85%, 55%)')}>
  <ColorArea className='h-40 w-64'>
    <ColorArea.Thumb />
  </ColorArea>
</ColorPicker>
```

## Anti-patterns

- Thumb не из kit (div вместо `ColorArea.Thumb`)
- `style={{ ['--color-area-background']: … }}` на родителе
- ColorArea без ColorPicker-контекста и без value
- Выдуманные слоты кроме `Thumb`

## Соседи

- `color-picker` — state + popover
- `color-slider` — одномерные каналы
- `color-swatch` — превью цвета