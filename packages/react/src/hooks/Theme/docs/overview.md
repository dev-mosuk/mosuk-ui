# useTheme

Import: `@mosuk/ui/hooks/Theme`

Legacy (deprecated): `@mosuk/ui/hooks/theme` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { useTheme } from '@mosuk/ui/hooks/Theme';
import { ThemeProvider, Theme } from '@mosuk/ui/providers/Theme';
```

## Когда использовать

- Нужно читать или переключать светлую/тёмную тему в клиентских компонентах.
- Тема должна сохраняться между визитами (через `ThemeProvider` и `storageKey`).
- Один источник правды для `data-theme` на корне документа и для CSS-токенов kit.

Не подходит для разовой проверки `prefers-color-scheme` без синхронизации с kit — используйте провайдер.

## Как подключить

1. Оберните приложение (или layout) в `ThemeProvider` из `@mosuk/ui/providers/Theme`.
2. Внутри дерева вызывайте `useTheme()` — хук читает контекст провайдера.
3. Не импортируйте внутренние модули `@/providers/Theme/context` и файлы `.partials`.

```tsx
'use client';

import { useTheme } from '@mosuk/ui/hooks/Theme';
import { ThemeProvider, Theme } from '@mosuk/ui/providers/Theme';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider storageKey='mosuk-theme' defaultTheme={Theme.Light}>
      {children}
    </ThemeProvider>
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      type='button'
      onClick={() =>
        setTheme(theme === Theme.Dark ? Theme.Light : Theme.Dark)
      }
    >
      Тема: {theme}
    </button>
  );
}
```

## Usage

`useTheme()` возвращает текущую тему и функцию смены. Значения темы — `Theme.Light` и `Theme.Dark` (строки `light` / `dark`), те же enum доступны на `useTheme.ENUMS.Theme` и `ThemeProvider.ENUMS.Theme`.

Провайдер принимает `defaultTheme` и опциональный `storageKey` для записи выбора в `localStorage`.

## Examples

### Переключатель в шапке

```tsx
'use client';

import { useTheme } from '@mosuk/ui/hooks/Theme';
import { Theme } from '@mosuk/ui/providers/Theme';
import { Button } from '@mosuk/ui/components/Button';
import { Moon, Sun } from 'lucide-react';

export function HeaderThemeButton() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === Theme.Dark;

  return (
    <Button
      size={8}
      variant='ghost'
      format='icon'
      onClick={() => setTheme(isDark ? Theme.Light : Theme.Dark)}
    >
      {isDark ? <Sun strokeWidth={2} /> : <Moon strokeWidth={2} />}
    </Button>
  );
}
```

### Синхронизация с внешним состоянием

```tsx
'use client';

import { useTheme } from '@mosuk/ui/hooks/Theme';
import { Theme } from '@mosuk/ui/providers/Theme';
import { useEffect } from 'react';

export function SyncThemeToAnalytics() {
  const { theme } = useTheme();

  useEffect(() => {
    // пример: отправка текущей темы во внешний слой
    console.log('theme', theme);
  }, [theme]);

  return null;
}
```

### Начальная тема из провайдера

```tsx
import { ThemeProvider, Theme } from '@mosuk/ui/providers/Theme';

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme={Theme.Dark} storageKey='app-theme-v1'>
      {children}
    </ThemeProvider>
  );
}
```

## Styling

У хука собственных CSS-файлов нет; визуал задаётся токенами темы на `:root` / `[data-theme='dark']` после работы `ThemeProvider`.

## API

### `useTheme(): UseThemeProps`

| Поле | Тип | Описание |
| --- | --- | --- |
| `theme` | `Theme` | Текущая тема (`light` \| `dark`). |
| `setTheme` | `(theme: Theme \| \`${Theme}\`) => void` | Устанавливает тему и сохраняет при наличии `storageKey` у провайдера. |

### `ThemeProvider` (`@mosuk/ui/providers/Theme`)

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Дерево приложения. |
| `defaultTheme` | `Theme \| \`${Theme}\`` | — | Тема до первого чтения storage. |
| `storageKey` | `string` | — | Ключ `localStorage`; без ключа выбор не переживает перезагрузку. |

### `Theme` enum

| Значение | Строка |
| --- | --- |
| `Theme.Light` | `light` |
| `Theme.Dark` | `dark` |

## Accessibility

- Кнопка переключения темы должна иметь понятную подпись (`aria-label` или видимый текст), а не только иконку без имени.
- Не полагайтесь на цвет как единственный индикатор состояния — пара иконок/текста «Светлая / Тёмная» предпочтительнее.
- Смена темы не должна сбрасывать фокус с активного элемента; избегайте полного remount layout при `setTheme`.

## Anti-patterns

### Плохо: хук вне провайдера

```tsx
export function Broken() {
  const { theme } = useTheme(); // Error: useTheme must be used within <ThemeProvider>
  return <span>{theme}</span>;
}
```

### Хорошо

```tsx
<ThemeProvider>
  <Broken />
</ThemeProvider>
```

### Плохо: прямой импорт контекста

```tsx
import { ThemeContext } from '@/providers/Theme/contexts/Theme.context';
```

### Хорошо

```tsx
import { useTheme } from '@mosuk/ui/hooks/Theme';
```

### Плохо: дублировать логику `data-theme` вручную

```tsx
document.documentElement.setAttribute('data-theme', 'dark');
```

### Хорошо

```tsx
const { setTheme } = useTheme();
setTheme(Theme.Dark);
```