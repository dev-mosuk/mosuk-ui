# ProgressBar — agent guide

## Назначение

Горизонтальный детерминированный или loading-прогресс. Compound: корень + `ProgressBar.Indicator`.

## Import

```ts
import { ProgressBar } from '@mosuk/ui/components/ProgressBar';
```

## Анатомия

```tsx
<ProgressBar value={65} aria-label="Загрузка">
  <ProgressBar.Indicator />
</ProgressBar>
```

## Как собрать (агент)

1. `get_component_docs` slug `progress-bar`.
2. Всегда рендерите `ProgressBar.Indicator` — не свой div-полоска.
3. `value`, `min`, `max`, `isLoading` на корне; не `--progress-bar-value` на wrapper.
4. `size`, `variant` — props.

## Встроенные стили

`data-size`, `data-variant`, `data-loading`. Track/fill — CSS kit.

### Bad

```tsx
<div className="[--progress-bar-value:80%]">
  <ProgressBar value={10}><ProgressBar.Indicator /></ProgressBar>
</div>
```

### Good

```tsx
<ProgressBar value={80} aria-label="Прогресс">
  <ProgressBar.Indicator />
</ProgressBar>
```

## Пример

См. `demo/main.md` в kit.

## Anti-patterns

- Индикатор без `ProgressBar.Indicator`
- `role="progressbar"` на wrapper
- Utility bg на track вместо `variant`

## Соседи

- `progress-circle` — круговой индикатор
- `skeleton` — неизвестная геометрия без процента