# ButtonGroup — agent guide

## Назначение

Кликабельный control: кнопка, переключатель, слайдер. Бери kit, не `<button className={...}>` с нуля.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/ButtonGroup';
```

## Анатомия

```tsx
import { Button } from 'mosuk-ui/components/Button';
import { ButtonGroup } from 'mosuk-ui/components/ButtonGroup';

<ButtonGroup>
  <Button />
  <ButtonGroup.Separator />
  <Button />
</ButtonGroup>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `button-group` — Props и Example.
2. Children как у Button — внутри рендер `Button` (COMPOSITION.md § Button family).
3. Не дублируй стили на `Toggle.Button` / `Segment.Button` / `Tabs.Header.Item`.

## Встроенные стили / children

См. **COMPOSITION.md** (Tier 1–2). Host задаёт font-size и svg; не Typography внутри action-host.

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { Button } from 'mosuk-ui/components/Button';
import { ButtonGroup } from 'mosuk-ui/components/ButtonGroup';

export default function Example() {
  return (
    <ButtonGroup variant='primary' size={8}>
      <Button>
        <AlignLeft strokeWidth={2} />
        Слева
      </Button>
      <ButtonGroup.Separator />
      <Button>
        <AlignCenter strokeWidth={2} />
        Центр
      </Button>
      <ButtonGroup.Separator />
      <Button>
        <AlignRight strokeWidth={2} />
        Справа
      </Button>
    </ButtonGroup>
  );
}
```

## Anti-patterns

- Typography внутри кнопки
- shrink-0 на каждой иконке
- text-zinc-* вместо variant
- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/button` → `mosuk-ui/components/button`
