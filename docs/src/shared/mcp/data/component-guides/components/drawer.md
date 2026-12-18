# Drawer — agent guide

## Назначение

Поверх контента: модалка, drawer, popover. Собирай только compound-слоты из Anatomy.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Drawer';
```

## Анатомия

```tsx
import { Drawer } from 'mosuk-ui/components/Drawer';

<Drawer>
  <Drawer.Open />
  <Drawer.Viewport>
    <Drawer.Viewport.Backdrop />
    <Drawer.Viewport.Popup>
      <Drawer.Viewport.Popup.Handle />
      <Drawer.Viewport.Popup.Header>
        <Drawer.Close />
      </Drawer.Viewport.Popup.Header>
      <Drawer.Viewport.Popup.Body />
      <Drawer.Viewport.Popup.Footer />
    </Drawer.Viewport.Popup>
  </Drawer.Viewport>
</Drawer>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `drawer` — Props и Example.
2. Скопируй дерево из § Анатомия без пропуска Portal/Viewport/Backdrop.
3. Open/Close — kit-триггеры, не свой state-div.
4. `className` на layout шапки/тела, не замена variant popup.

## Встроенные стили / children

Popup/Backdrop стилизует variant feature. Контент Body — Typography снаружи примитивов kit внутри overlay.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { X } from 'lucide-react';
import { Drawer } from 'mosuk-ui/components/Drawer';

export default function Example() {
  return (
    <Drawer direction='right'>
      <Drawer.Open
        className={classNames(
          'button-8',
          'px-3',
          'action-fill-primary-500',
          'text-white',
          'cursor-pointer',
        )}
      >
        Открыть
      </Drawer.Open>

      <Drawer.Viewport>
        <Drawer.Viewport.Backdrop />

        <Drawer.Viewport.Popup>
          <Drawer.Viewport.Popup.Handle />

          <Drawer.Viewport.Popup.Header
            className={classNames('flex items-center justify-between', 'gap-3')}
          >
            <span className={classNames('text-sm', 'font-medium')}>
              Панель
            </span>
            <Drawer.Close
              className={classNames(
                'icon-8',
                'flex items-center justify-center',
                'action-fill-gray-100',
                'cursor-pointer',
              )}
            >
              <X strokeWidth={1.5} />
            </Drawer.Close>
          </Drawer.Viewport.Popup.Header>

          <Drawer.Viewport.Popup.Body>
            <span className={classNames('text-sm', 'text-gray-500')}>
              Фильтры, детали заявки или меню.
            </span>
          </Drawer.Viewport.Popup.Body>

          <Drawer.Viewport.Popup.Footer
            className={classNames('flex items-center justify-end', 'gap-2')}
          >
            <Drawer.Close
              className={classNames(
                'button-8',
                'px-3',
                'action-fill-gray-100',
                'cursor-pointer',
              )}
            >
              Закрыть
            </Drawer.Close>
          </Drawer.Viewport.Popup.Footer>
        </Drawer.Viewport.Popup>
      </Drawer.Viewport>
    </Drawer>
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

- `components/dialog` → `mosuk-ui/components/dialog`
