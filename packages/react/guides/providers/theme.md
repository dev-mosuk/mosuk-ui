# Theme — agent guide (provider)

## Назначение

Корневой `ThemeProvider`: `light` / `dark`, `data-theme` на документе, опциональный `storageKey`.

## Import

```ts
import { ThemeProvider } from '@mosuk/ui/providers/Theme';
import { useTheme } from '@mosuk/ui/hooks/Theme';
```

Дока: `dist/docs/providers/Theme.md`. Hook guide: `hooks/theme.md`.

## Анатомия

```tsx
import { ThemeProvider } from '@mosuk/ui/providers/Theme';

export function RootLayout({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
```

## Как собрать (агент)

1. Provider — один раз в root layout (client boundary по docs).
2. `useTheme` только под Provider; переключение темы — через hook API, не ручной `classList` на `html`.
3. Не изобретайте `createTheme` — используйте enum/constants из пакета.

## Встроенные стили / children

Токены темы приходят из `@mosuk-ui/styles`; **не** дублируйте palette CSS vars на wrapper Provider.

## Пример

```tsx
'use client';

import { Button } from '@mosuk/ui/components/Button';
import { useTheme } from '@mosuk/ui/hooks/Theme';
import { Theme, ThemeProvider } from '@mosuk/ui/providers/Theme';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <Button
      type="button"
      size={8}
      variant="outline"
      onClick={() => setTheme(theme === Theme.Dark ? Theme.Light : Theme.Dark)}
    >
      Тема
    </Button>
  );
}
```

## Anti-patterns

- `useTheme` без Provider
- Inline overrides глобальных semantic colors на `body`
- Параллельный next-themes без согласования с kit

## Соседи

- `hooks/theme`
- `components/button` — toggle UI