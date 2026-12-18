# ButtonGroup — agent guide

## Import

```ts
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';
```

Legacy (deprecated): `@mosuk/ui/components/button-group`.

## Анатомия

```tsx
<ButtonGroup variant="primary" size={8}>
  <Button>Left</Button>
  <ButtonGroup.Separator />
  <Button>Right</Button>
</ButtonGroup>
```

## Как собрать

1. `get_component_docs` slug `button-group`.
2. Дети — только `Button` и `ButtonGroup.Separator`.
3. `isDetached` для капсулы, иначе слитая полоса.

## Запреты

- Не `--button-group-*` на родителе.
- Не Toggle/Segment кнопки внутри группы.
- Не Typography внутри Button.
- Не выдуманные compound-слоты.
- Не `disabled` на Button — `isDisabled`.

## CSS variables

`--button-group-bg`, `--button-group-size` — kit; detached + variant задают фон капсулы.

## Соседи

`Button` children; не `Toggle` selection.

Полная документация: `packages/react/src/components/ButtonGroup/docs/overview.md`.