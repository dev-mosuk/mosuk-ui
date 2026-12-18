# Toasts — agent guide (provider)

## Назначение

Глобальные toast-уведомления: Provider + hook + imperative service.

## Import

```ts
import { ToastsProvider } from '@mosuk/ui/providers/Toasts';
import { useToasts } from '@mosuk/ui/hooks/Toasts';
import { toastsService } from '@mosuk/ui/services/Toasts';
```

Дока: `dist/docs/providers/Toasts.md`.

## Анатомия

```tsx
import { ToastsProvider } from '@mosuk/ui/providers/Toasts';

export function AppShell({ children }: { children: React.ReactNode }) {
  return <ToastsProvider>{children}</ToastsProvider>;
}
```

## Как собрать (агент)

1. Triad: Provider в layout; UI вызывает `useToasts`; вне React — `toastsService`.
2. Не монтируйте второй портал toasts в приложении.
3. Текст toast — plain string/children по docs, не nested layout cards без нужды.

## Встроенные стили / children

Viewport и анимации задаёт kit; z-index не переопределять на родителе layout.

## Пример

```tsx
'use client';

import { Button } from '@mosuk/ui/components/Button';
import { useToasts } from '@mosuk/ui/hooks/Toasts';

export function SaveAction() {
  const { show } = useToasts();
  return (
    <Button
      size={8}
      variant="primary"
      type="button"
      onClick={() => show({ title: 'Сохранено' })}
    >
      Сохранить
    </Button>
  );
}
```

## Anti-patterns

- `alert()` вместо kit toasts в product UI
- Импорт внутреннего context пакета
- Дублирование Provider на каждой странице

## Соседи

- `components/toast` — leaf presentation
- `hooks/toasts`, `services/toasts`