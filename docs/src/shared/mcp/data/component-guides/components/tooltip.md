# Tooltip — agent guide

## Назначение

Поверх контента: модалка, drawer, popover. Собирай только compound-слоты из Anatomy.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Tooltip';
```

## Анатомия

```tsx
import { Tooltip } from 'mosuk-ui/components/Tooltip';

<Tooltip>
  <Tooltip.Open />
  <Tooltip.Content>
    <Tooltip.Content.Arrow />
  </Tooltip.Content>
</Tooltip>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `tooltip` — Props и Example.
2. Скопируй дерево из § Анатомия без пропуска Portal/Viewport/Backdrop.
3. Open/Close — kit-триггеры, не свой state-div.
4. `className` на layout шапки/тела, не замена variant popup.

## Встроенные стили / children

Popup/Backdrop стилизует variant feature. Контент Body — Typography снаружи примитивов kit внутри overlay.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Button } from 'mosuk-ui/components/Button';
import { Tooltip } from 'mosuk-ui/components/Tooltip';

export default function Example() {
  return (
    <Tooltip>
      <Tooltip.Open as={Button} variant='secondary' size={8}>
        Наведите
      </Tooltip.Open>
      <Tooltip.Content className={classNames('px-2 py-1', 'text-sm')}>
        Короткая подсказка
      </Tooltip.Content>
    </Tooltip>
  );
}
```

## Anti-patterns

- Один div вместо Drawer.Viewport.Popup
- Свой portal без kit
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/popover` → `mosuk-ui/components/popover`
