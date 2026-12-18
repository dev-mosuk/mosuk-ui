# Empty — agent guide

## Назначение

Медиа, empty, skeleton, прогресс — показ состояния, не форма ввода.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Empty';
```

## Анатомия

```tsx
import { Empty } from 'mosuk-ui/components/Empty';

<Empty>
  <Empty.Icon />
  <Empty.Subject />
  <Empty.Comment />
  <Empty.Button />
</Empty>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `empty` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

См. **COMPOSITION.md** (Tier 1–2). Host задаёт font-size и svg; не Typography внутри action-host.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from 'mosuk-ui/components/Empty';

export default function Example() {
  return (
    <Empty className={classNames('w-full max-w-xl', 'h-64')}>
      <Empty.Icon>
        <Inbox strokeWidth={2} />
      </Empty.Icon>
      <Empty.Subject>Пока пусто</Empty.Subject>
      <Empty.Comment>
        Добавьте первый элемент, чтобы увидеть его здесь.
      </Empty.Comment>
      <Empty.Button>Добавить</Empty.Button>
    </Empty>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/button` → `mosuk-ui/components/button`
