# ButtonActions — agent guide

## Import

```ts
import { ButtonActions } from '@mosuk/ui/components/ButtonActions';
```

Legacy (deprecated): `@mosuk/ui/components/button-actions`.

## Анатомия

```tsx
<ButtonActions orientation="horizontal" align="end">
  <Button variant="ghost">Отмена</Button>
  <Button variant="primary">Сохранить</Button>
</ButtonActions>
```

## Как собрать

1. `get_component_docs` slug `button-actions`.
2. Дети — `Button` напрямую, без лишнего flex-wrapper.
3. `orientation` / `align` вместо дублирования `justify-*` на host.

## Запреты

- Не `--button-actions-gap` на родителе — gap из kit или `className` на `ButtonActions`.
- Не оборачивать кнопки во внутренний `div.flex`.
- Не путать с `ButtonGroup` (слитые кнопки).
- Не `disabled` на панели — `isDisabled`.
- Не выдумывать compound-слоты кроме public API.

## CSS variables

`--button-actions-gap` задаёт kit в `styles.module.css`. Выравнивание — props `align` / `orientation`.

## Соседи

`Button` как children; для слитых кнопок — `ButtonGroup`.

Полная документация: `packages/react/src/components/ButtonActions/docs/overview.md`.