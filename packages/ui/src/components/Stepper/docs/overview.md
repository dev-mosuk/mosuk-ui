# Stepper

Импорт:

```tsx
import { Stepper, useStepperStep } from '@mosuk/ui/components/Stepper';
```

Устаревший путь (deprecated): `@mosuk/ui/components/stepper`.

## Когда использовать

- Пошаговый процесс: checkout, онбординг, мастер с 3–7 шагами.
- Номера/иконки в `Stepper.Step`, соединительная линия — встроенная между шагами; дуга прогресса — `Stepper.Progress` (опционально).
- `useStepperStep` — статус шага (`data-status`) внутри `Stepper.Step`.

Не для произвольных вкладок без порядка — `Tabs`.

## Anatomy

```tsx
<Stepper step={1} defaultStep={0} onStepChange={…}>
  <Stepper.Step>1</Stepper.Step>
  <Stepper.Step>2</Stepper.Step>
  <Stepper.Progress progress={0.5} />
</Stepper>
```

Части: `Stepper`, `Stepper.Step`, `Stepper.Progress`. Хук: `useStepperStep`.

## Usage

```tsx
import { Stepper } from '@mosuk/ui/components/Stepper';

export default function CheckoutStepper({ step }: { step: number }) {
  return (
    <Stepper step={step} size={6} stroke={2} aria-label='Оформление заказа'>
      <Stepper.Step>Корзина</Stepper.Step>
      <Stepper.Step>Доставка</Stepper.Step>
      <Stepper.Step>Оплата</Stepper.Step>
    </Stepper>
  );
}
```

## Examples

### Uncontrolled

```tsx
import { Stepper } from '@mosuk/ui/components/Stepper';

export default function DefaultStepper() {
  return (
    <Stepper defaultStep={0}>
      <Stepper.Step />
      <Stepper.Step />
      <Stepper.Step />
    </Stepper>
  );
}
```

### Вертикальный outline

```tsx
import { Stepper } from '@mosuk/ui/components/Stepper';

export default function VerticalOutline() {
  return (
    <Stepper orientation='vertical' variant='outline' defaultStep={1}>
      <Stepper.Step>Профиль</Stepper.Step>
      <Stepper.Step>Адрес</Stepper.Step>
    </Stepper>
  );
}
```

### Progress ring

```tsx
import { Stepper } from '@mosuk/ui/components/Stepper';

export default function WithProgress({ step }: { step: number }) {
  const total = 4;
  return (
    <Stepper step={step}>
      {Array.from({ length: total }, (_, index) => (
        <Stepper.Step key={index}>{index + 1}</Stepper.Step>
      ))}
      <Stepper.Progress progress={step / (total - 1)} />
    </Stepper>
  );
}
```

### useStepperStep внутри Step

```tsx
import { Stepper, useStepperStep } from '@mosuk/ui/components/Stepper';

function StepLabel({ children }: { children: React.ReactNode }) {
  const { status } = useStepperStep();
  return <span data-status={status}>{children}</span>;
}

export default function CustomStep() {
  return (
    <Stepper defaultStep={0}>
      <Stepper.Step>
        <StepLabel>Шаг 1</StepLabel>
      </Stepper.Step>
    </Stepper>
  );
}
```

## Styling

| Prop (Stepper) | Эффект |
| --- | --- |
| `size` | `--stepper-size-prop`, размер кружка |
| `stroke` | толщина линии / border шага |
| `variant` | `fill` \| `outline` |
| `orientation` | `horizontal` \| `vertical` |
| `className` | layout ряда шагов |

**CSS-переменные** (host `.stepper`, не wrapper):

| Переменная | Кто задаёт |
| --- | --- |
| `--stepper-size-prop`, `--stepper-size` | prop / utility |
| `--stepper-stroke` | prop / utility |
| `--stepper-variant`, `--stepper-orientation` | utility |
| `--stepper-primary-color`, `--stepper-secondary-color` | Kit |
| `--stepper-step-bg`, `--stepper-step-color` | Kit |
| `--stepper-shift` | Kit animation |
| `--stepper-duration-line`, `--stepper-duration-step`, `--stepper-duration-delay`, `--stepper-ease` | Kit |

`Stepper.Step` / `Progress`: prop `stroke`, `className` для позиционирования; не переопределяйте `--stepper-primary-color` снаружи.

## API

### `Stepper`

| Prop | Тип | Описание |
| --- | --- | --- |
| `size` | `number` | |
| `stroke` | `number` | |
| `variant` | StepperVariant | |
| `orientation` | `'horizontal' \| 'vertical'` | |
| `step` | `number` | controlled index |
| `defaultStep` | `number` | |
| `onStepChange` | `(step: number) => void` | |
| `className` | `string` | |
| `children` | `ReactNode` | Step, Progress |
| … | `HTMLAttributes<HTMLDivElement>` без children | |

### `Stepper.Step`

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | `ElementType` | default `button` |
| `ref` | `Ref` | |
| `stroke` | `number` | override |
| `style` | `CSSProperties` | |
| `className` | `string` | |
| `tabIndex` | `number` | |
| `onClick` | `MouseEventHandler` | |
| `children` | `ReactNode` | номер/иконка |
| … | `PropsOf<C>` | |

### `Stepper.Progress`

| Prop | Тип | Описание |
| --- | --- | --- |
| `as` | `ElementType` | default `figure` |
| `ref` | `Ref` | |
| `stroke` | `number` | |
| `progress` | `number` | 0–1 |
| `style` | `CSSProperties` | |
| `className` | `string` | |
| … | `PropsOf<C>` без children | |

### `useStepperStep`

`UseStepperStepProps` пустой; возвращает контекст шага (status, index) внутри `Stepper.Step`.

## Accessibility

- Шаги — focusable (`Stepper.Step` default `button`); задайте `aria-label` на Stepper или текст в children.
- Текущий шаг визуально выделен kit (`data-status`); для SR дополните текстом «Шаг 2 из 5».
- Не используйте только цвет линии как единственный индикатор.

## Anti-patterns

### Bad

```tsx
<div style={{ ['--stepper-primary-color' as string]: 'green' }}>
  <Stepper><Stepper.Step>1</Stepper.Step></Stepper>
</div>
```

### Good

```tsx
<Stepper variant='fill' defaultStep={0}>
  <Stepper.Step>1</Stepper.Step>
</Stepper>
```

### Bad

```tsx
<Stepper>
  <div className="step" onClick={go}>1</div>
</Stepper>
```

### Good

```tsx
<Stepper step={n} onStepChange={setN}>
  <Stepper.Step onClick={…}>1</Stepper.Step>
</Stepper>
```