# Stepper — agent guide

## Назначение

Нумерованные шаги процесса; опционально `Stepper.Progress` между шагами.

## Import

```ts
import { Stepper, useStepperStep } from '@mosuk/ui/components/Stepper';
```

## Анатомия

```tsx
<Stepper step={1} onStepChange={setStep}>
  <Stepper.Step>1</Stepper.Step>
  <Stepper.Progress />
  <Stepper.Step>2</Stepper.Step>
</Stepper>
```

## Как собрать (агент)

1. `get_component_docs` slug `stepper`.
2. Controlled: `step` + `onStepChange` или `defaultStep`.
3. `useStepperStep` только внутри `Stepper.Step`.
4. `--stepper-primary-color` не на layout-wrapper.

## Встроенные стили

`size`, `stroke`, `variant`, `orientation` на `Stepper`.

### Bad

```tsx
<div onClick={setStep}>
  <Stepper><span>1</span></Stepper>
</div>
```

### Good

```tsx
<Stepper step={n} onStepChange={setStep} aria-label="Шаги">
  <Stepper.Step />
</Stepper>
```

## Anti-patterns

- Кликабельные div вместо `Stepper.Step`
- CSS vars stepper на родителе

## Соседи

- `tabs` — панели без порядка