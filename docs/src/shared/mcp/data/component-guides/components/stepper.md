# Stepper — agent guide

## Назначение

Шаги, табы, сегменты — переключение контекста; active state через props kit.

## Import

```ts
import { /* см. Anatomy */ } from 'mosuk-ui/components/Stepper';
```

## Анатомия

```tsx
import { Stepper } from 'mosuk-ui/components/Stepper';

<Stepper>
  <Stepper.Step />
  <Stepper.Progress />
  <Stepper.Step />
</Stepper>
```

## Как собрать (агент)

1. `get_component_guide` / этот файл — workflow; `get_component_docs` kind `components` slug `stepper` — Props и Example.
2. Слоты и compound — строго из Anatomy.
3. `get_component_source_styles` при кастомном `className` на host.

## Встроенные стили / children

Сначала props и variant kit; Tailwind на host — только layout (`w-full`, margin).

## Пример

Фрагмент из docs; полный код — `get_component_docs`.

```tsx
import { Stepper } from 'mosuk-ui/components/Stepper';
import { useState } from 'react';

export default function Example() {
  const [step, setStep] = useState(1);

  return (
    <Stepper step={step} onStepChange={setStep}>
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
    </Stepper>
  );
}
```

## Anti-patterns

- Копия исходников mosuk-ui в `src/`
- Выдуманные compound-слоты
- Публичные DOM-props (`disabled`) вместо `is*`

## Соседи

- `components/tabs` → `mosuk-ui/components/tabs`
