# ThemeProvider

Import: `@mosuk/ui/providers/Theme`

Legacy (deprecated): `@mosuk/ui/providers/theme` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { ThemeProvider, Theme } from '@mosuk/ui/providers/Theme';
import { useTheme } from '@mosuk/ui/hooks/Theme';
```

## Когда использовать

- Нужна глобальная светлая/тёмная тема для всего kit и приложения.
- Тема должна синхронизироваться с `data-theme` на `<html>` и опционально сохраняться в `localStorage`.
- Несколько клиентских островов должны видеть одну и ту же тему.

Без провайдера хук `useTheme` выбросит ошибку.

## Как подключить

1. Подключите `ThemeProvider` как можно выше в клиентском дереве (часто корневой layout с `'use client'` или обёртка).
2. Передайте `defaultTheme` и при необходимости `storageKey`.
3. В потомках используйте `useTheme` из `@mosuk/ui/hooks/Theme` — не импортируйте внутренний `ThemeContext`.

```tsx
'use client';

import { ThemeProvider, Theme } from '@mosuk/ui/providers/Theme';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider storageKey='mosuk-ui-theme' defaultTheme={Theme.Light}>
      {children}
    </ThemeProvider>
  );
}
```

## Usage

Провайдер монтирует контекст с полями `theme` и `setTheme`. При смене темы обновляется атрибут на корне документа, чтобы CSS-слои kit подхватили токены.

Enum `Theme` реэкспортируется из пакета провайдера и дублируется на `ThemeProvider.ENUMS.Theme`.

## Examples

### Next.js: провайдер в client layout

```tsx
'use client';

import { ThemeProvider, Theme } from '@mosuk/ui/providers/Theme';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme={Theme.Light} storageKey='docs-theme'>
      {children}
    </ThemeProvider>
  );
}
```

### Фиксированная тема без storage

```tsx
import { ThemeProvider, Theme } from '@mosuk/ui/providers/Theme';

export function DarkOnlyShell({ children }: { children: React.ReactNode }) {
  return <ThemeProvider defaultTheme={Theme.Dark}>{children}</ThemeProvider>;
}
```

### Чтение темы в дочернем компоненте

```tsx
'use client';

import { useTheme } from '@mosuk/ui/hooks/Theme';

export function CurrentThemeLabel() {
  const { theme } = useTheme();
  return <span data-testid='theme'>{theme}</span>;
}
```

## Styling

Собственных CSS-модулей у провайдера нет; стили темы задаются глобальными токенами kit при `data-theme`.

## API

### `ThemeProvider`

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Оборачиваемое дерево. |
| `defaultTheme` | `Theme \| \`${Theme}\`` | — | Начальная тема, если в storage пусто. |
| `storageKey` | `string` | — | Ключ `localStorage` для персистентности. |

### `Theme` enum

| Константа | Значение |
| --- | --- |
| `Theme.Light` | `light` |
| `Theme.Dark` | `dark` |

### Контекст (только через `useTheme`)

| Поле | Тип |
| --- | --- |
| `theme` | `Theme` |
| `setTheme` | `(theme: Theme \| \`${Theme}\`) => void` |

## Accessibility

- Провайдер сам по себе не рендерит UI; доступность зависит от контролов смены темы (подписи, контраст после переключения).
- Убедитесь, что оба режима проходят проверку контраста для основного текста и кнопок.
- При гидратации из `localStorage` избегайте «мигания» неправильной темы: задайте осмысленный `defaultTheme`.

## Anti-patterns

### Плохо: несколько независимых провайдеров на одной странице

```tsx
<ThemeProvider>
  <Header />
</ThemeProvider>
<ThemeProvider>
  <Main />
</ThemeProvider>
```

### Хорошо: один провайдер на приложение

```tsx
<ThemeProvider>
  <Header />
  <Main />
</ThemeProvider>
```

### Плохо: импорт контекста напрямую

```tsx
import { ThemeContext } from '@/providers/Theme/contexts/Theme.context';
```

### Хорошо

```tsx
import { useTheme } from '@mosuk/ui/hooks/Theme';
```

### Плохо: хранить тему только в React state без провайдера kit

Токены kit не обновятся.

### Хорошо

Используйте `setTheme` из `useTheme`.