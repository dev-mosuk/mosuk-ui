# Toggle — agent guide

## Назначение

Шаги, табы, сегменты — переключение контекста; active state через props kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Toggle';
```

## Анатомия

```tsx
import { Toggle } from 'mosuk-ui/components/Toggle';

<Toggle>
  <Toggle.Button />
  <Toggle.Indicator />
</Toggle>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `toggle` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

См. **COMPOSITION.md** (Tier 1–2). Host задаёт font-size и svg; не Typography внутри action-host.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { LayoutGrid, List, Table2 } from 'lucide-react';
import { Toggle } from 'mosuk-ui/components/Toggle';
import { useState } from 'react';

export default function Example() {
  const views = [
    { value: 'grid', icon: LayoutGrid, name: 'Сетка' },
    { value: 'list', icon: List, name: 'Список' },
    { value: 'table', icon: Table2, name: 'Таблица' },
  ];

  const [view, setView] = useState('grid');

  return (
    <Toggle value={view} onChange={setView} variant="primary">
      {views.map((item, index) => {
        const Icon = item.icon;

        return (
          <Toggle.Button key={index} value={item.value}>
            <Icon strokeWidth={1.5} />
            {item.name}
          </Toggle.Button>
        );
      })}

      <Toggle.Indicator />
    </Toggle>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/segment` → `mosuk-ui/components/segment`
