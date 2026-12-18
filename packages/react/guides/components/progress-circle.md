# ProgressCircle — agent guide

## Назначение

Круговой прогресс; children в центре поверх `ProgressCircle.Indicator`.

## Import

```ts
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';
```

## Анатомия

```tsx
<ProgressCircle value={40} size={12}>
  <ProgressCircle.Indicator />
</ProgressCircle>
```

## Как собрать (агент)

1. `get_component_docs` slug `progress-circle`.
2. `Indicator` обязателен для SVG-дуги.
3. `stroke`, `size`, `variant` — props на корне.

## Встроенные стили

`--progress-circle-size-prop`, `--progress-circle-track` — host only.

### Bad

```tsx
<ProgressCircle value={50}>
  <svg className="stroke-primary" />
</ProgressCircle>
```

### Good

```tsx
<ProgressCircle value={50} aria-label="50%">
  <ProgressCircle.Indicator />
</ProgressCircle>
```

## Anti-patterns

- CSS vars track на родителе
- Кастомный SVG вместо Indicator

## Соседи

- `progress-bar`