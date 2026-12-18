# Segment — agent guide

## Назначение

Шаги, табы, сегменты — переключение контекста; active state через props kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Segment';
```

## Анатомия

```tsx
import { Segment } from 'mosuk-ui/components/Segment';

<Segment>
  <Segment.Button />
  <Segment.Indicator />
</Segment>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `segment` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

См. **COMPOSITION.md** (Tier 1–2). Host задаёт font-size и svg; не Typography внутри action-host.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Phone, Store, Truck } from 'lucide-react';
import { Segment } from 'mosuk-ui/components/Segment';
import { useState } from 'react';

export default function Example() {
  const methods = [
    { value: 'pickup', icon: Store, name: 'Самовывоз' },
    { value: 'delivery', icon: Truck, name: 'Доставка' },
    { value: 'phone', icon: Phone, name: 'Обсудить по телефону' },
  ];

  const [method, setMethod] = useState('pickup');

  return (
    <Segment value={method} onChange={setMethod} variant="secondary">
      {methods.map((item, index) => {
        const Icon = item.icon;

        return (
      <Segment.Button key={index} value={item.value}>
              <Icon strokeWidth={1.5} />
              {item.name}
            </Segment.Button>
          );
        })}

      <Segment.Indicator />
      </Segment>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/toggle` → `mosuk-ui/components/toggle`
- `components/tabs` → `mosuk-ui/components/tabs`
