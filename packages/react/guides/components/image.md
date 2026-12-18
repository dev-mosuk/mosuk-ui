# Image — agent guide

## Назначение

Image.Loader/View/Fallback. size, variant на host.

## Import

```ts
import { Image } from '@mosuk/ui/components/Image';
```

## Как собрать (агент)

1. `get_component_docs` kind `components` slug `image`.
2. Слоты — строго из Anatomy в overview.
3. className — layout; цвет/размер — props.

## Встроенные стили

Не задавать внутренние `--*` фичи на родительской обёртке. См. overview → Styling.

### Bad

```tsx
<div style={{ ['--image-' as string]: '…' }}><Image /></div>
```

### Good

```tsx
<Image />
```

## Пример

Полный код — `get_component_docs` и `demo/main.md`.

## Anti-patterns

- Выдуманные props/slots
- Копия исходников kit в приложении
- DOM `disabled` вместо `isDisabled` где есть is*

## Соседи

См. overview и соседние display-компоненты в llms-components.
