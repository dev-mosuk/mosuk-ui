# Code

Подсветка синтаксиса для блоков и сниппетов (react-syntax-highlighter). Передайте строку `code` и параметры отображения.

Импорт: `import { Code } from '@mosuk/ui/components/Code';`  
Legacy (deprecated): `@mosuk/ui/components/code`.

## Когда использовать

- Документация, примеры API, вставки в статьи.
- Длинные листинги с номерами строк (`isLineNumbers`).
- Не для inline `` `кода` `` в абзаце — используйте `Typography` / markdown.

## Anatomy

```tsx
<Code code={source} language="tsx" />
```

## Usage

Обязательный prop `code`. Остальное — тонкая обёртка над SyntaxHighlighter.

```tsx
import { Code } from '@mosuk/ui/components/Code';

const snippet = `export function hello() {
  return 'world';
}`;

export function Snippet() {
  return (
    <Code code={snippet} language="typescript" isLineNumbers isWrapLongLines />
  );
}
```

## Examples

### TypeScript с номерами строк

```tsx
import { Code } from '@mosuk/ui/components/Code';

export function TsBlock() {
  return (
    <Code
      code={'const x: number = 1;'}
      language="typescript"
      isLineNumbers
    />
  );
}
```

### Bash без inline-стилей highlighter

```tsx
import { Code } from '@mosuk/ui/components/Code';

export function Shell() {
  return (
    <Code
      code={'npm install @mosuk/ui'}
      language="bash"
      isInlineStyles={false}
    />
  );
}
```

### Перенос длинных строк

```tsx
import { Code } from '@mosuk/ui/components/Code';

export function Wrapped() {
  return (
    <Code
      code={'const veryLong = '.repeat(20)}
      language="javascript"
      isWrapLines
      isWrapLongLines
    />
  );
}
```

### Кастомная тема `syntax`

```tsx
import { Code } from '@mosuk/ui/components/Code';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

export function Dark() {
  return <Code code="console.log(1)" language="javascript" syntax={oneDark} />;
}
```

## Styling

### Props

`isLineNumbers`, `isWrapLines`, `syntax` — вместо правки DOM highlighter снаружи.

### data-*

Задаются внутри реализации highlighter, публичного контракта нет.

### CSS variables

Специфичные `--*` фичи Code не экспортируются; фон и шрифт — из темы `syntax` или глобальных токенов docs.

### className

Через пропсы SyntaxHighlighter (наследование `CodeProps`), layout обёртки — соседний `div`.

## API

### Code

| Prop | Тип |
| --- | --- |
| `code` | `string` (required) |
| `syntax` | тема highlighter |
| `isLineNumbers` | `boolean` |
| `isInlineLineNumbers` | `boolean` |
| `isInlineStyles` | `boolean` |
| `isWrapLines` | `boolean` |
| `isWrapLongLines` | `boolean` |
| `style` | `CSSProperties` |
| `language` | string (из SyntaxHighlighter) |
| … | прочие props SyntaxHighlighter, кроме `children`, `customStyle`, дубликатов флагов |

## Accessibility

- Код только для чтения: не используйте `Code` как editable field.
- Длинные листинги: обеспечьте горизонтальный scroll или `isWrapLongLines` без потери читаемости.
- Контраст темы `syntax` проверяйте на фоне страницы.

## Anti-patterns

### Bad

```tsx
<pre className="text-xs bg-black text-green-400 p-4">
  {source}
</pre>
```

### Good

```tsx
<Code code={source} language="tsx" />
```

### Bad

```tsx
<Code code={userInput} language="js" />
```

### Good

```tsx
<Code code={sanitizedSnippet} language="js" />
```