# Chat

Import: `@mosuk/ui/components/Chat`

Legacy (deprecated): `@mosuk/ui/components/chat` — тот же API, предпочитайте PascalCase-путь.

```tsx
import { Chat, useChat } from '@mosuk/ui/components/Chat';
```

## Когда использовать

- Полнофункциональный UI чата: лента сообщений, composer с chips, tools, sources, approvals.
- Нужен compound API согласованный с AI/assistant сценариями (reasoning, tool calls, модели).
- Комposer сам поднимает `ChatProvider`; для головного уровня используйте `useChat` там, где провайдер уже есть.

Не подходит для простого `<textarea>` + список — возьмите `Textarea` и layout вручную.

## Anatomy

```tsx
<Chat>
  <Chat.Viewport>
    <Chat.Viewport.Message variant='…' side='start'>
      <Chat.Viewport.Message.Avatar />
      <Chat.Viewport.Message.Editor />
      <Chat.Viewport.Message.Reasoning>
        <Chat.Viewport.Message.Reasoning.Trigger />
        <Chat.Viewport.Message.Reasoning.Content />
      </Chat.Viewport.Message.Reasoning>
      <Chat.Viewport.Message.Actions>
        <Chat.Viewport.Message.Actions.Copy />
        <Chat.Viewport.Message.Actions.Retry />
      </Chat.Viewport.Message.Actions>
    </Chat.Viewport.Message>
    <Chat.Viewport.Separator />
    <Chat.Viewport.ScrollButton />
  </Chat.Viewport>

  <Chat.Composer value={doc} onSubmit={onSubmit}>
    <Chat.Composer.Input />
    <Chat.Composer.Toolbar>
      <Chat.Composer.Button />
      <Chat.Composer.Model>
        <Chat.Composer.Model.Trigger />
        <Chat.Composer.Model.Popover>
          <Chat.Composer.Model.Search />
          <Chat.Composer.Model.List>
            <Chat.Composer.Model.Group>
              <Chat.Composer.Model.Item />
            </Chat.Composer.Model.Group>
          </Chat.Composer.Model.List>
        </Chat.Composer.Model.Popover>
      </Chat.Composer.Model>
      <Chat.Composer.Submit />
    </Chat.Composer.Toolbar>
    <Chat.Composer.Suggestions>
      <Chat.Composer.Suggestions.Item />
    </Chat.Composer.Suggestions>
  </Chat.Composer>

  <Chat.Tool state='…'>
    <Chat.Tool.Trigger />
    <Chat.Tool.Content>
      <Chat.Tool.Args />
      <Chat.Tool.Result />
      <Chat.Tool.Error />
      <Chat.Tool.Approval />
    </Chat.Tool.Content>
  </Chat.Tool>

  <Chat.Sources>
    <Chat.Sources.Trigger />
    <Chat.Sources.Content>
      <Chat.Sources.List />
    </Chat.Sources.Content>
  </Chat.Sources>

  <Chat.Approval>
    <Chat.Approval.Header />
    <Chat.Approval.Title />
    <Chat.Approval.Content />
    <Chat.Approval.Options>
      <Chat.Approval.Option />
    </Chat.Approval.Options>
    <Chat.Approval.Footer />
  </Chat.Approval>

  <Chat.Shimmer />
</Chat>
```

## Usage

Корень `Chat` — layout host (`mosuk-chat`). `Chat.Composer` оборачивает ввод в `ChatProvider` и управляет документом `ChatComposerDocument` (массив text/chip сегментов). Хук `useChat()` читает тот же контекст (submit, chips, pending).

```tsx
'use client';

import { Chat } from '@mosuk/ui/components/Chat';

export function AssistantChat() {
  return (
    <Chat className='flex h-dvh flex-col'>
      <Chat.Viewport className='min-h-0 flex-1'>
        <Chat.Viewport.Message side='start' variant='default'>
          Привет! Чем помочь?
        </Chat.Viewport.Message>
      </Chat.Viewport>
      <Chat.Composer onSubmit={(doc) => console.log(doc)}>
        <Chat.Composer.Input placeholder='Сообщение…' />
        <Chat.Composer.Toolbar>
          <Chat.Composer.Submit />
        </Chat.Composer.Toolbar>
      </Chat.Composer>
    </Chat>
  );
}
```

## Examples

### Сообщение пользователя и статус

```tsx
'use client';

import { Chat } from '@mosuk/ui/components/Chat';

export function MessageStates() {
  return (
    <Chat.Viewport>
      <Chat.Viewport.Message
        side='end'
        variant='default'
        status={Chat.Viewport.Message.ENUMS.Status.Read}
        time='12:40'
      >
        Текст пользователя
      </Chat.Viewport.Message>
    </Chat.Viewport>
  );
}
```

### Composer с подсказками

```tsx
'use client';

import { Chat } from '@mosuk/ui/components/Chat';

const hints = ['Сводка', 'План', 'Код'];

export function ComposerSuggestions() {
  return (
    <Chat.Composer onSubmit={() => {}}>
      <Chat.Composer.Input />
      <Chat.Composer.Suggestions>
        {hints.map((label) => (
          <Chat.Composer.Suggestions.Item key={label}>{label}</Chat.Composer.Suggestions.Item>
        ))}
      </Chat.Composer.Suggestions>
      <Chat.Composer.Toolbar>
        <Chat.Composer.Submit />
      </Chat.Composer.Toolbar>
    </Chat.Composer>
  );
}
```

### Tool call

```tsx
'use client';

import { Chat } from '@mosuk/ui/components/Chat';

export function ToolBlock() {
  return (
    <Chat.Tool state={Chat.Tool.ENUMS.State.Result}>
      <Chat.Tool.Trigger>Поиск</Chat.Tool.Trigger>
      <Chat.Tool.Content>
        <Chat.Tool.Args>{`{ "q": "@mosuk/ui" }`}</Chat.Tool.Args>
        <Chat.Tool.Result>3 результата</Chat.Tool.Result>
      </Chat.Tool.Content>
    </Chat.Tool>
  );
}
```

### Sources

```tsx
'use client';

import { Chat } from '@mosuk/ui/components/Chat';

export function SourcesBlock() {
  return (
    <Chat.Sources>
      <Chat.Sources.Trigger>2 источника</Chat.Sources.Trigger>
      <Chat.Sources.Content>
        <Chat.Sources.List />
      </Chat.Sources.Content>
    </Chat.Sources>
  );
}
```

### useChat в кастомной кнопке

```tsx
'use client';

import { useChat } from '@mosuk/ui/components/Chat';
import { Button } from '@mosuk/ui/components/Button';

export function StopGeneration() {
  const { isPending, stop } = useChat();

  if (!isPending) return null;

  return (
    <Button size={8} variant='secondary' onClick={stop}>
      Остановить
    </Button>
  );
}
```

_(Кнопка должна быть внутри дерева с активным `ChatProvider` — обычно под `Chat.Composer`.)_

## Styling

**Props:** `className` на host и слотах; `variant` / `side` / `status` на Message; `state` на Tool; `isDisabled` / `isPending` на Composer.

**data-\* / группы:** `group/chat` на корне; отдельные части используют data-атрибуты в CSS modules (см. исходники слота).

**CSS-переменные (корень, светлая/тёмная тема):**

`--chat-surface`, `--chat-surface-drag`, `--chat-surface-border`, `--chat-surface-shadow`, `--chat-color`, `--chat-muted`, `--chat-placeholder`, `--chat-chip-bg`, `--chat-chip-border`, `--chat-composer-chip-bg`, `--chat-composer-chip-color`, `--chat-composer-editor-max-height`, `--chat-composer-offset`, `--chat-composer-toolbar-size`, `--chat-avatar-bg`, `--chat-avatar-border`, `--chat-avatar-color`, `--chat-status-send`, `--chat-status-read`, `--chat-file-meta`, `--chat-tool-shell`, `--chat-tool-body`.

Переопределяйте на host `.mosuk-chat` или предке с токенами темы.

## API

### `Chat`

`ChatProps` — `HTMLAttributes<HTMLDivElement>`.

### `useChat(): ChatContextProps`

| Поле | Тип | Описание |
| --- | --- | --- |
| `value` | `ChatComposerDocument` | Сегменты composer. |
| `setValue` | `(doc) => void` | Замена документа. |
| `submit` | `() => void` | Отправка. |
| `insertChip` / `removeChip` | функции | Chips. |
| `registerEditor` | `(api) => void` | Связь с input. |
| `renderChip` | optional render | Кастом chip UI. |
| `isDisabled` / `isPending` | `boolean` | Состояния. |
| `canSubmit` | `boolean` | Можно отправить. |
| `stop` / `focus` | функции | Стрим / фокус. |

### `Chat.Composer`

| Prop | Тип | Описание |
| --- | --- | --- |
| `value` / `defaultValue` | `ChatComposerDocument` | Контроль документа. |
| `onValueChange` | `(doc) => void` | Изменения. |
| `onSubmit` | `(doc) => void` | Submit формы. |
| `renderChip` | render prop | Chip UI. |
| `isDisabled` / `isPending` | `boolean` | Блокировка / стрим. |
| `onStop` | `() => void` | Стоп генерации. |

Типы сегментов: `Chat.Composer.TextSegment`, `ChipSegment`, `InsertChip`, `Document`.

### `Chat.Viewport.Message`

| Prop | Тип |
| --- | --- |
| `variant` | `ChatMessageVariant` |
| `side` | `'start' \| 'end'` |
| `time` | `ReactNode` |
| `status` | `ChatMessageStatus \| null` |

ENUMS: `Chat.Viewport.Message.ENUMS.Status`, `Variant`.

### `Chat.Tool`

`state`: `Chat.Tool.ENUMS.State`; слоты Trigger, Content, Args, Result, Error, Approval, Group.

### `Chat.Source` / `Chat.Sources`

Списки цитат и превью (`Source.Item` тип в namespace).

### `Chat.Approval`

Вопросы, опции, шаги, skip/continue — см. `Chat.Approval.*` props в типах namespace.

## Accessibility

- Composer input должен иметь `placeholder` или связанный `<label>`.
- Кнопки Submit / Stop / Tool triggers — с текстом или `aria-label`.
- Reasoning и tool blocks: раскрывающиеся Trigger должны управлять видимостью для keyboard (kit использует кнопки/паттерны Base UI — не ломайте роли кастомным `div onClick`).
- Лента сообщений: сохраняйте логический порядок DOM; `ScrollButton` — для длинных сессий.

## Anti-patterns

### Плохо: `useChat` вне `Chat.Composer` / провайдера

```tsx
function Orphan() {
  const { submit } = useChat(); // error
}
```

### Хорошо

Внутри `Chat.Composer` или дерева с `ChatProvider`.

### Плохо: Typography внутри Submit как единственная подпись без контракта Button

Используйте `Chat.Composer.Submit` и children по паттерну kit Button.

### Хорошо

```tsx
<Chat.Composer.Submit>Отправить</Chat.Composer.Submit>
```

### Плохо: плоский textarea вместо Composer при нужных chips/tools

Теряется document model.

### Хорошо

`Chat.Composer` + сегменты.

### Плохо: импорт `@/components/Chat/contexts/...`

### Хорошо

`@mosuk/ui/components/Chat` и `useChat`.