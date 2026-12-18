# Toasts — agent guide

## Назначение

Imperative API вне React (ответ API, не из render). Provider должен быть смонтирован.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/services/Toasts';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `services` slug `toasts` — Props и Example.
2. Не вызывай из render без необходимости — только обработчики, effects, route handlers.
3. Provider того же feature должен быть в приложении.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { toastsService } from '@mosuk/ui/services/Toasts';

export default function Example() {
  return (
    <Button
      onClick={() =>
        toastsService.success('Заказ сохранён', {
          comment: 'Можно продолжить оформление',
          action: { children: 'Ок' },
        })
      }
      className={classNames(
        'button-8',
        'action-fill-green-500',
        'hover:action-fill-green-600',
      )}
    >
      <span className={classNames('text-white', 'font-light')}>
        toastsService.success
      </span>
    </Button>
  );
}
```

## Anti-patterns

- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `providers/toasts` → `@mosuk/ui/providers/toasts`
- `hooks/toasts` → `@mosuk/ui/hooks/toasts`
