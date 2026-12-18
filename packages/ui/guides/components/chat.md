# Chat — agent guide

## Назначение

Списки, чат, таблицы — составные деревья; слоты не упрощай до одного div.

## Import

```ts
import { /* см. Anatomy */ } from '@mosuk/ui/components/Chat';
```

## Анатомия

```tsx
import { Chat } from '@mosuk/ui/components/Chat';

<Chat>
  <Chat.Viewport>
    <Chat.Viewport.Separator />
    <Chat.Viewport.Message>
      <Chat.Viewport.Message.Avatar />
      <Chat.Viewport.Message.Image />
      <Chat.Viewport.Message.File />
    </Chat.Viewport.Message>
  </Chat.Viewport>
  <Chat.Composer onSubmit={onSubmit}>
    <Chat.Composer.Input />
    <Chat.Composer.Toolbar>
      <Chat.Composer.Submit />
    </Chat.Composer.Toolbar>
  </Chat.Composer>
</Chat>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `chat` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. Styling host: `get_component_docs` и `dist/docs/.../overview.md` § Styling; `className` — только layout, без CSS vars на родителе.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Send } from 'lucide-react';
import { Chat } from '@mosuk/ui/components/Chat';

export default function Example() {
  return (
    <Chat className={classNames('w-full', 'max-w-sm', 'h-80')}>
      <Chat.Viewport>
        <Chat.Viewport.Separator>Сегодня</Chat.Viewport.Separator>
        <Chat.Viewport.Message side='start' time='10:01'>
          Привет! Как дела с заказом?
        </Chat.Viewport.Message>
        <Chat.Viewport.Message
          side='end'
          time='10:02'
          status={Chat.Viewport.Message.ENUMS.Status.Read}
        >
          Уже в доставке.
        </Chat.Viewport.Message>
      </Chat.Viewport>

      <Chat.Composer onSubmit={(value) => console.log(value)}>
        <Chat.Composer.Input placeholder='Сообщение' />
        <Chat.Composer.Toolbar>
          <Chat.Composer.Submit aria-label='Отправить'>
            <Send strokeWidth={2} />
          </Chat.Composer.Submit>
        </Chat.Composer.Toolbar>
      </Chat.Composer>
    </Chat>
  );
}
```

## Anti-patterns

- Копия исходников @mosuk/ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/typography` → `@mosuk/ui/components/typography`
