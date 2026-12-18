# TextEditor

Импорт: `@mosuk/ui/components/TextEditor`

Legacy (deprecated): `@mosuk/ui/components/text-editor` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { TextEditor } from '@mosuk/ui/components/TextEditor';
```

## Когда использовать

Rich-text на TipTap: статьи, заметки, комментарии с форматированием. Корень создаёт editor; `TextEditor.Toolbar` + кнопки и `TextEditor.Content` — область ввода. Без вложенного `Typography` внутри content.

## Anatomy

Части из `index.ts`:

```tsx
import { TextEditor } from '@mosuk/ui/components/TextEditor';

<TextEditor>
  <TextEditor.Toolbar>
    <TextEditor.ToolbarGroup>
      <TextEditor.ToggleButton command='bold' />
    </TextEditor.ToolbarGroup>
  </TextEditor.Toolbar>
  <TextEditor.Content />
</TextEditor>
```

Также: `ActionButton`, `CommandButton`, `AlignButton`, `HeadingSelect`, `LinkPopover`. Хуки: `useTextEditor`, `useTextEditorState`. `TextEditor.ENUMS.Variant`.

## Usage

```tsx
'use client';

import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function ArticleEditor() {
  return (
    <TextEditor
      variant='primary'
      placeholder='Начните писать...'
      maxLength={5000}
      onValueChange={(json, d) => console.log(d.words)}
      className='w-full'
    >
      <TextEditor.Toolbar>
        <TextEditor.ToolbarGroup>
          <TextEditor.ToggleButton command='bold' aria-label='Жирный' />
          <TextEditor.ToggleButton command='italic' aria-label='Курсив' />
        </TextEditor.ToolbarGroup>
        <TextEditor.ToolbarGroup>
          <TextEditor.HeadingSelect size={8} />
        </TextEditor.ToolbarGroup>
      </TextEditor.Toolbar>
      <TextEditor.Content />
    </TextEditor>
  );
}
```

## Examples

### Минимальный toolbar

```tsx
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function Example() {
  return (
    <TextEditor placeholder='Текст'>
      <TextEditor.Toolbar>
        <TextEditor.ToggleButton command='bold' />
        <TextEditor.ToggleButton command='bulletList' />
      </TextEditor.Toolbar>
      <TextEditor.Content />
    </TextEditor>
  );
}
```

### secondary variant

```tsx
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function Example() {
  return (
    <TextEditor variant='secondary'>
      <TextEditor.Content />
    </TextEditor>
  );
}
```

### isReadOnly просмотр

```tsx
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function Example() {
  return (
    <TextEditor isReadOnly defaultValue={{ type: 'doc', content: [] }}>
      <TextEditor.Content />
    </TextEditor>
  );
}
```

### Align + LinkPopover

```tsx
import { TextEditor } from '@mosuk/ui/components/TextEditor';

export default function Example() {
  return (
    <TextEditor>
      <TextEditor.Toolbar>
        <TextEditor.ToolbarGroup>
          <TextEditor.AlignButton align='alignCenter' aria-label='По центру' />
          <TextEditor.LinkPopover />
        </TextEditor.ToolbarGroup>
      </TextEditor.Toolbar>
      <TextEditor.Content />
    </TextEditor>
  );
}
```

## Styling

### Props вместо самодельных классов

`variant` (`primary` | `secondary`), `placeholder`, `maxLength`, `isDisabled`, `isReadOnly`. Кнопки тулбара — готовые части, не сырые `<button className=…>`.

### data-*

`data-variant` на корне редактора; ProseMirror — внутренние классы kit.

### CSS variables

Переиспользуются токены input-подобного поля:

| Переменная | Кто задаёт | Назначение |
| --- | --- | --- |
| `--text-editor-variant` | utilities | Зеркало variant |
| `--input-bg` … `--input-border-focus` | kit по variant / dark | Фон content |
| `--anchor-width` | Popover (Link) | Ширина anchor |

Собственных произвольных `--text-editor-*` для потребителя нет. **Не** задавайте `--input-bg` на обёртке страницы.

### className layout-only

На root: `w-full`. Content: не переопределяйте prose цвета — variant уже настроен.

## API

### TextEditor

| Prop | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `variant` | `'primary'` \| `'secondary'` | `'primary'` | |
| `placeholder` | `string` | kit default | |
| `aria-label` / `aria-labelledby` / `aria-describedby` | string | — | a11y |
| `extensions` | `Extensions` | — | TipTap |
| `editorOptions` | `Partial<EditorOptions>` | — | |
| `value` / `defaultValue` | `JSONContent` | — | |
| `maxLength` | `number` | — | CharacterCount |
| `isDisabled` | `boolean` | `false` | |
| `isReadOnly` | `boolean` | `false` | |
| `style` | `CSSProperties` | — | |
| `className` | `string` | — | |
| `onValueChange` | `(JSONContent, ValueChangeDetails) => void` | — | details: html, text, isEmpty, characters, words |
| `children` | `ReactNode` | — | Toolbar, Content |

### TextEditor.Content

`className` + `HTMLAttributes<HTMLDivElement>` без className.

### TextEditor.Toolbar / ToolbarGroup

`className`, `children`, div attrs.

### TextEditor.ToggleButton

| Prop | Тип | Описание |
| --- | --- | --- |
| `command` | TextEditorToggleCommand | bold, italic, … |
| `tooltip` | `ReactNode` | |
| `aria-label` | `string` | Обязателен для icon-only |
| `className` / `children` | | |

### TextEditor.ActionButton

`action`: undo | redo | clearFormatting.

### TextEditor.CommandButton

`onCommand(editor)`, `isActive`, `isDisabled` fn|bool.

### TextEditor.AlignButton

`align`: alignLeft | alignCenter | alignRight | alignJustify.

### TextEditor.HeadingSelect

`className`, `size` (number).

### TextEditor.LinkPopover

`className`, `tooltip`.

### useTextEditor / useTextEditorState

Контекст editor; state hook для селекторов.

## Accessibility

Задайте `aria-label` на корне или свяжите с видимым заголовком. Кнопки тулбара — с `aria-label` / tooltip. `isDisabled` отключает тулбар и редактирование.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--input-bg' as string]: 'white' }}>
  <TextEditor variant='primary' />
</div>
```

### Good

```tsx
<TextEditor variant='secondary' aria-label='Описание товара'>
  <TextEditor.Content />
</TextEditor>
```
