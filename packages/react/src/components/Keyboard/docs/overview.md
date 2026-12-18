# Keyboard

Визуализация сочетаний клавиш для подсказок UI и документации. Состав: `Keyboard.Key`, `Keyboard.Symbol`.

Импорт: `import { Keyboard } from '@mosuk/ui/components/Keyboard';`  
Legacy (deprecated): `@mosuk/ui/components/keyboard`.

## Когда использовать

- Подсказки горячих клавиш рядом с пунктом меню.
- Строки вида «⌘ K» в onboarding.
- Справочник shortcuts в docs.

Не имитируйте клавиши span-ами с border — используйте kit.

## Anatomy

```tsx
<Keyboard>
  <Keyboard.Symbol name="command" />
  <Keyboard.Key>K</Keyboard.Key>
</Keyboard>
```

## Usage

Host по умолчанию `as='kbd'`, `variant='secondary'`.

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function SearchShortcut() {
  return (
    <Keyboard variant="secondary">
      <Keyboard.Symbol name="command" />
      <Keyboard.Key>K</Keyboard.Key>
    </Keyboard>
  );
}
```

## Examples

### Символы modifier

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function Modifiers() {
  return (
    <Keyboard>
      <Keyboard.Symbol name="ctrl" />
      <Keyboard.Symbol name="shift" />
      <Keyboard.Key>P</Keyboard.Key>
    </Keyboard>
  );
}
```

### Текстовая клавиша Enter

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function EnterRow() {
  return (
    <Keyboard>
      <Keyboard.Symbol name="enter" />
    </Keyboard>
  );
}
```

### Вариант оформления

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function PrimaryKbd() {
  return (
    <Keyboard variant="primary">
      <Keyboard.Key>Esc</Keyboard.Key>
    </Keyboard>
  );
}
```

### Win и Alt на Windows-подсказках

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function WinShortcut() {
  return (
    <Keyboard>
      <Keyboard.Symbol name="win" />
      <Keyboard.Key>L</Keyboard.Key>
    </Keyboard>
  );
}
```

### Несколько групп

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function Chord() {
  return (
    <span className="inline-flex items-center gap-2">
      <Keyboard>
        <Keyboard.Symbol name="command" />
        <Keyboard.Key>,</Keyboard.Key>
      </Keyboard>
      затем
      <Keyboard>
        <Keyboard.Key>V</Keyboard.Key>
      </Keyboard>
    </span>
  );
}
```

### Пробел и функциональные клавиши

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function FunctionRow() {
  return (
    <Keyboard variant="secondary">
      <Keyboard.Symbol name="fn" />
      <Keyboard.Key>F1</Keyboard.Key>
    </Keyboard>
  );
}
```

### Стрелки навигации

```tsx
import { Keyboard } from '@mosuk/ui/components/Keyboard';

export function Arrows() {
  return (
    <Keyboard>
      <Keyboard.Symbol name="up" />
      <Keyboard.Symbol name="down" />
    </Keyboard>
  );
}
```

## Styling

### Props

`variant` на `Keyboard`. `Keyboard.Symbol` — `name` из фиксированного набора (`command`, `shift`, …).

### data-*

| Элемент | Атрибут |
| --- | --- |
| Keyboard | `data-variant` |

### CSS variables

Внутренние токены клавиш в module CSS; публичного списка `--keyboard-*` для переопределения с родителя нет.

### className

Layout цепочки (`inline-flex gap-2` снаружи).

Символы (`Keyboard.Symbol`) не принимают произвольные unicode-имена — только ключи из `KEYBOARD_SYMBOLS_MAP`.

## API

### Keyboard

| Prop | Тип |
| --- | --- |
| `as` | `ElementType` (default `'kbd'`) |
| `variant` | `'primary' \| 'secondary'` (default `'secondary'`) |
| `className` | `string` |
| `children` | `Keyboard.Symbol` \| `Keyboard.Key` |

### Keyboard.Symbol

| Prop | Тип |
| --- | --- |
| `name` | `Keyboard.SymbolName` (`command`, `shift`, …) |
| `as` | default `'abbr'` |

### Keyboard.Key

| Prop | Тип |
| --- | --- |
| `children` | `ReactNode` (буква/подпись) |
| `as` | default `'span'` |

## Accessibility

- `Keyboard.Symbol` рендерится как `abbr` с понятной подписью символа.
- Дублируйте shortcut текстом («Command K») рядом с визуалом для screen readers.
- Не полагайтесь только на цвет `variant` для различия клавиш.
- Группируйте несколько `Keyboard` рядом с `gap`, не сливайте в один нечитаемый ряд без пауз.

## Anti-patterns

### Bad

```tsx
<span className="rounded border px-1 text-xs">⌘</span>
<span className="rounded border px-1 text-xs">K</span>
```

### Good

```tsx
<Keyboard>
  <Keyboard.Symbol name="command" />
  <Keyboard.Key>K</Keyboard.Key>
</Keyboard>
```

### Bad

```tsx
<Keyboard.Symbol name="unknown" />
```

### Good

```tsx
<Keyboard.Symbol name="command" />
```

Для platform-specific подсказок комбинируйте `command` на macOS и `ctrl` в примерах документации под аудиторию.

В меню показывайте shortcut справа в одной строке с действием.

Список имён символов: см. `Keyboard.SymbolName` в типах пакета (`command`, `shift`, `ctrl`, `option`, `enter`, …).