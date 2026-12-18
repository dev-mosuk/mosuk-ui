# Dialog — agent guide

## Назначение

Поверх контента: модалка, drawer, popover. Собирай только compound-слоты из Anatomy.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Dialog';
```

## Анатомия

```tsx
import { Dialog } from 'mosuk-ui/components/Dialog';

<Dialog>
  <Dialog.Open />
  <Dialog.Viewport>
    <Dialog.Viewport.Backdrop />
    <Dialog.Viewport.Popup>
      <Dialog.Close />
      <Dialog.Viewport.Popup.Header />
      <Dialog.Viewport.Popup.Body />
      <Dialog.Viewport.Popup.Footer />
    </Dialog.Viewport.Popup>
  </Dialog.Viewport>
</Dialog>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `dialog` — Props и Example.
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
import { Dialog } from 'mosuk-ui/components/Dialog';

export default function Example() {
  return (
    <Dialog>
      <Dialog.Open
        className={classNames(
          'button-8',
          'px-3',
          'action-fill-primary-500',
          'text-white',
          'cursor-pointer',
        )}
      >
        Открыть
      </Dialog.Open>

      <Dialog.Viewport>
        <Dialog.Viewport.Backdrop />

        <Dialog.Viewport.Popup>
          <Dialog.Close
            className={classNames(
              'absolute top-2 right-2 z-10',
              'icon-8',
              'flex items-center justify-center',
              'action-fill-gray-100',
              'cursor-pointer',
            )}
          >
            <X strokeWidth={1.5} />
          </Dialog.Close>

          <Dialog.Viewport.Popup.Header>
            <span className={classNames('text-sm', 'font-medium')}>
              Подтверждение
            </span>
          </Dialog.Viewport.Popup.Header>

          <Dialog.Viewport.Popup.Body>
            <span className={classNames('text-sm', 'text-gray-500')}>
              Модальное окно для действия, которое нужно подтвердить.
            </span>
          </Dialog.Viewport.Popup.Body>

          <Dialog.Viewport.Popup.Footer
            className={classNames('flex items-center justify-end', 'gap-2')}
          >
            <Dialog.Close
              className={classNames(
                'button-8',
                'px-3',
                'action-fill-gray-100',
                'cursor-pointer',
              )}
            >
              Отмена
            </Dialog.Close>
            <Dialog.Close
              className={classNames(
                'button-8',
                'px-3',
                'action-fill-primary-500',
                'text-white',
                'cursor-pointer',
              )}
            >
              Подтвердить
            </Dialog.Close>
          </Dialog.Viewport.Popup.Footer>
        </Dialog.Viewport.Popup>
      </Dialog.Viewport>
    </Dialog>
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

- `components/drawer` → `mosuk-ui/components/drawer`
