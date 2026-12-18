# ColorField — agent guide

## Назначение

Текстовый ввод цвета с визуальной группой. Слоты: `Group`, `Input`, `Prefix`, `Suffix`.

## Import

```ts
import { ColorField } from '@mosuk/ui/components/ColorField';
import { parseColor } from '@mosuk/ui/components/ColorPicker';
```

## Анатомия

```tsx
<ColorField value={color} onChange={setColor} aria-label='Цвет'>
  <ColorField.Group variant='secondary'>
    <ColorField.Prefix><ColorSwatch color={color} size='sm' /></ColorField.Prefix>
    <ColorField.Input />
  </ColorField.Group>
</ColorField>
```

## Как собрать (агент)

1. `get_component_docs` slug `color-field` — Props, Styling, Examples.
2. `isFullWidth` на Field и/или Group; `variant` на Group (`primary` | `secondary`).
3. Имя поля: `aria-label` или RAC `Label`. Нет `Typography` внутри Input.

## Встроенные стили

Собственных runtime CSS vars нет. `data-variant`, `data-full-width`, `data-invalid` на Group.

## Пример

```tsx
<ColorField defaultValue={parseColor('#2563eb')} aria-label='Hex'>
  <ColorField.Group>
    <ColorField.Input />
  </ColorField.Group>
</ColorField>
```

## Anti-patterns

- Сырой `<input>` вместо `ColorField.Input`
- Inline `--color-zinc-*` на обёртке вместо `variant`
- `disabled` вместо `isDisabled`
- Выдуманные слоты кроме Group/Input/Prefix/Suffix

## Соседи

- `color-swatch` — Prefix
- `color-picker` — расширенный выбор