# Button — agent guide

## Import

```ts
import { Button } from '@mosuk/ui/components/Button';
```

Legacy (deprecated): `@mosuk/ui/components/button`.

## Анатомия

```tsx
<Button variant="primary" size={8}>
  <Icon strokeWidth={2} />
  Подпись
</Button>
```

## Как собрать

1. `get_component_docs` slug `button` — полный API и demo fences.
2. `variant` + `size` + опционально `format`, `press`, `animation`.
3. Children: lucide + строка, без `Typography` внутри.

## Запреты

- Не выдумывать props `color` / `tone` — их нет.
- Не ставить `--button-*` на родительском `div` — палитра из `variant` в kit CSS.
- Не `disabled` — только `isDisabled` / `isLoading`.
- Не `text-zinc-*` / `bg-*` на host вместо `variant`.
- Не копировать kit button в `src/` через className-only `div`.

## Стили

Токены `--button-bg`, `--button-color`, … объявлены в `packages/react/.../Button/styles/styles.module.css`. Потребитель меняет вид через props, не через CSS variables снаружи.

## Соседи

`ButtonGroup`, `ButtonActions`, `Action`; `Toggle.Button` / `Segment.Button` рендерят `Button` внутри.

Полная документация: `packages/react/src/components/Button/docs/overview.md`.