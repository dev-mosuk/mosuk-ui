# TimePicker — agent guide

## Назначение

Выбор времени (`Time` из `@internationalized/date`). Leaf, без compound.

## Import

```ts
import { TimePicker } from '@mosuk/ui/components/TimePicker';
```

## Анатомия

```tsx
<TimePicker value={time} onChange={setTime} aria-label="Время" />
```

## Как собрать (агент)

1. `get_component_docs` slug `time-picker`.
2. `isInvalid`, `isDisabled`, `isReadOnly` — публичные props.
3. Нет публичного `size` — не выдумывать.

## Стили

`--time-picker-bg`, `--time-picker-option-bg*` в модуле. Не parent overrides.

## Bad

```tsx
<TimePicker className="[--time-picker-bg:black]" size={10} />
```

## Good

```tsx
<TimePicker
  value={time}
  onChange={setTime}
  isInvalid={hasError}
  aria-labelledby="time-label"
  className="w-40"
/>
```

## Anti-patterns

- string вместо `Time` в state
- Выдуманный prop `size`
- `--time-picker-bg` на wrapper