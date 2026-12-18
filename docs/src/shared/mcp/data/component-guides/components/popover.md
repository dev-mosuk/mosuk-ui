# Popover — agent guide

## Назначение

Поверх контента: модалка, drawer, popover. Собирай только compound-слоты из Anatomy.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Popover';
```

## Анатомия

```tsx
import { Popover } from 'mosuk-ui/components/Popover';

<Popover>
  <Popover.Open />
  <Popover.Overview>
    <Popover.Overview.Popup>
      <Popover.Close />
    </Popover.Overview.Popup>
  </Popover.Overview>
</Popover>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `popover` — Props и Example.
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
import { Popover } from 'mosuk-ui/components/Popover';

export default function Example() {
  return (
    <Popover>
      <Popover.Open as={Button} variant='secondary' size={8}>
        Открыть
      </Popover.Open>

      <Popover.Overview>
        <Popover.Overview.Popup
          className={classNames('flex flex-col', 'w-56', 'gap-1', 'p-3')}
        >
          <span className={classNames('text-sm', 'font-medium')}>
            Popover
          </span>
          <span className={classNames('text-sm', 'text-gray-500')}>
            Панель у триггера: меню, подсказка, короткий блок.
          </span>
        </Popover.Overview.Popup>
      </Popover.Overview>
    </Popover>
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

- `components/tooltip` → `mosuk-ui/components/tooltip`
