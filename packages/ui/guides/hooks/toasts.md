# Toasts — agent guide

## Назначение

Читает context Provider. Без Provider в layout — не вызывать.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/hooks/Toasts';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `hooks` slug `toasts` — Props и Example.
2. Убедись, что Provider смонтирован выше в дереве.
3. Вызывай hook только в client-компонентах под Provider.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { useToasts } from '@mosuk/ui/hooks/Toasts';

export default function Example() {
  const { toast } = useToasts();

  return (
    <Button
      onClick={() =>
        toast.success('Заказ сохранён', {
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
        toast.success
      </span>
    </Button>
  );
}
```

## Anti-patterns

- Вызов hook вне Provider
- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `providers/toasts` → `@mosuk/ui/providers/toasts`
- `services/toasts` → `@mosuk/ui/services/toasts`
- `components/toast` → `@mosuk/ui/components/toast`
