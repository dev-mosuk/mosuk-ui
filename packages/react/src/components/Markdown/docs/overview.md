# Markdown

Рендер markdown-строки через Streamdown: заголовки, списки, код, math (KaTeX). Children — **строка**, не ReactNode.

Импорт: `import { Markdown } from '@mosuk/ui/components/Markdown';`  
Legacy (deprecated): `@mosuk/ui/components/markdown`.

## Когда использовать

- AI-ответы, changelog, описания из CMS в формате MD.
- Потоковый вывод (`isStreaming`) при посимвольной генерации.
- Док-блоки с GFM и формулами.

Не передавайте JSX в `children` — только markdown-текст.

## Anatomy

```tsx
<Markdown>{markdownString}</Markdown>
```

## Usage

```tsx
import { Markdown } from '@mosuk/ui/components/Markdown';

const md = `## Заголовок

Параграф с **жирным** и \`кодом\`.`;

export function Answer({ text }: { text: string }) {
  return <Markdown isStreaming={false}>{text}</Markdown>;
}
```

## Examples

### Статический текст

```tsx
import { Markdown } from '@mosuk/ui/components/Markdown';

export function StaticBlock() {
  return (
    <Markdown>{'- пункт 1\n- пункт 2\n\n[Ссылка](https://example.com)'}</Markdown>
  );
}
```

### Потоковый режим

```tsx
import { Markdown } from '@mosuk/ui/components/Markdown';

export function StreamingAnswer({ partial }: { partial: string }) {
  return <Markdown isStreaming>{partial}</Markdown>;
}
```

### Блок кода внутри MD

```tsx
import { Markdown } from '@mosuk/ui/components/Markdown';

export function WithFence() {
  const md = '```ts\nconst a = 1;\n```';
  return <Markdown>{md}</Markdown>;
}
```

### Math

```tsx
import { Markdown } from '@mosuk/ui/components/Markdown';

export function Formula() {
  return <Markdown>{'Интеграл: $E=mc^2$'}</Markdown>;
}
```

## Styling

### Props

`isStreaming` переключает режим Streamdown. Визуал типографики — CSS модуля `mosuk-markdown`.

### data-*

Публичных data-атрибутов на корне нет.

### CSS variables

Типографика наследует токены `--text-*`, `--color-*` внутри module; не переопределяйте на родителе для «сжатия» шрифта — правьте контент или обёртку layout.

### className

На корневом `div` для margin/width.

## API

### Markdown

| Prop | Тип |
| --- | --- |
| `children` | `string` (required) |
| `isStreaming` | `boolean` (default `false`) |
| `className` | `string` |
| HTML div attrs | кроме `children` |

Внутренний `code` рендерится через `MarkdownCode` (не публичный subpath).

## Accessibility

- Заголовки в MD сохраняют иерархию — не пропускайте уровни в строке.
- Ссылки открываются как обычные `<a>` — задайте `rel` в markdown при внешних URL.
- KaTeX: убедитесь, что формула дублируется текстом при необходимости.

### Дополнительный className на корне

```tsx
import { Markdown } from '@mosuk/ui/components/Markdown';

export function Narrow() {
  const content = 'Текст в колонке.';
  return <Markdown className="max-w-prose mx-auto">{content}</Markdown>;
}
```

## Anti-patterns

### Bad

```tsx
<Markdown>
  <p>JSX внутри</p>
</Markdown>
```

### Good

```tsx
<Markdown>{'Параграф **жирный**'}</Markdown>
```

### Bad

```tsx
<div className="text-xs" style={{ fontSize: 10 }}>
  <Markdown>{content}</Markdown>
</div>
```

### Good

```tsx
<Markdown className="max-w-prose">{content}</Markdown>
```