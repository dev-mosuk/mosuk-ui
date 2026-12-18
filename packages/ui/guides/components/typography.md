# Typography — agent guide

## Назначение

Текст страницы: заголовки, параграфы, muted. Не вкладывать в Button/Chip/Link.

## Import

```ts
import { Typography } from '@mosuk/ui/components/Typography';
```

## Анатомия

```tsx
<Typography type="p2" variant="secondary">…</Typography>
```

## Как собрать (агент)

1. `get_component_docs` slug `typography` — полный overview.
2. Задай `type`, `variant`, `isMuted`, `isTruncate` на host.
3. Семантика: `type` или `as`; press — только если нужен эффект, не для кнопок.

## Встроенные стили

См. **COMPOSITION.md** § Typography. **Не** Typography внутри action-host. **Не** `--typography-*` на родителе.

### Bad

```tsx
<Button><Typography type="p4">Подпись</Typography></Button>
```

### Good

```tsx
<Typography type="h3" variant="primary">Заголовок</Typography>
```

## Пример

`get_component_docs` → Examples.

## Anti-patterns

- `color` prop (нет) — только `variant`
- Обёртка с CSS variables родителя
- Копия kit в `src/`

## Соседи

- `hint`, `section`, `article`
