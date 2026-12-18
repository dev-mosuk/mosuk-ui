# Theme — agent guide

## Назначение

Читает context Provider. Без Provider в layout — не вызывать.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/hooks/Theme';
```

## Анатомия

```tsx
// get_component_docs → ## Anatomy
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `hooks` slug `theme` — Props и Example.
2. Убедись, что Provider смонтирован выше в дереве.
3. Вызывай hook только в client-компонентах под Provider.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@mosuk/ui/components/Button';
import { useTheme } from '@mosuk/ui/hooks/Theme';
import { Theme } from '@mosuk/ui/providers/Theme';

export default function Example() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === Theme.Dark;

  return (
    <Button
      type='button'
      onClick={() => setTheme(isDark ? Theme.Light : Theme.Dark)}
      className={classNames('button-8', 'action-fill-primary-500')}
    >
      {isDark ? <Sun aria-hidden strokeWidth={2} /> : <Moon aria-hidden strokeWidth={2} />}
      <span className={classNames('text-white', 'font-light')}>setTheme</span>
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

- `providers/theme` → `@mosuk/ui/providers/theme`
