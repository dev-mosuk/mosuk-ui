# Toast — agent guide

## Назначение

Поверх контента: модалка, drawer, popover. Собирай только compound-слоты из Anatomy.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Toast';
```

## Анатомия

```tsx
import { Toast } from 'mosuk-ui/components/Toast';

<Toast>
  <Toast.Close />
</Toast>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `toast` — Props и Example.
2. Скопируй дерево из § Анатомия без пропуска Portal/Viewport/Backdrop.
3. Open/Close — kit-триггеры, не свой state-div.
4. `className` на layout шапки/тела, не замена variant popup.

## Встроенные стили / children

Popup/Backdrop стилизует variant feature. Контент Body — Typography снаружи примитивов kit внутри overlay.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { CircleCheck } from 'lucide-react';
import { Button } from 'mosuk-ui/components/Button';
import { Toast } from 'mosuk-ui/components/Toast';
import { toastsService } from 'mosuk-ui/services/Toasts';

export default function Example() {
  const handleShow = () => {
    toastsService.custom(
      <Toast
        className={classNames(
          'block',
          'p-3 lg:p-4',
          'bg-white',
          'border border-gray-100',
          'shadow-2xl shadow-gray-200/50',
          'scale-100',
          'cursor-default',
          'hover:scale-100',
        )}
      >
        <article className={classNames('flex gap-2.5')}>
          <CircleCheck
            strokeWidth={2}
            className={classNames(
              'size-4 min-w-4 min-h-4',
              'mt-0.5',
              'text-green-500',
            )}
            aria-hidden={true}
          />
          <div className={classNames('flex flex-col gap-1')}>
            <span className={classNames('text-sm', 'text-black font-normal')}>
              Заказ сохранён
            </span>
            <p
              className={classNames(
                'text-xs',
                'text-black font-light',
                'leading-relaxed',
              )}
            >
              Можно продолжить оформление. Мы отправили подтверждение на почту.
            </p>
          </div>
        </article>
        <nav
          className={classNames(
            'flex items-center justify-end gap-2',
            'w-full',
            'mt-4',
          )}
        >
          <Toast.Close
            as={Button}
            variant='primary'
            size={8}
            className={classNames('bg-green-500', 'hover:bg-green-600')}
          >
            Хорошо
          </Toast.Close>
        </nav>
      </Toast>,
    );
  };

  return (
    <Button onClick={handleShow} variant='primary' size={8}>
      Показать Toast
    </Button>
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

- `providers/toasts` → `mosuk-ui/providers/toasts`
- `hooks/toasts` → `mosuk-ui/hooks/toasts`
- `services/toasts` → `mosuk-ui/services/toasts`
