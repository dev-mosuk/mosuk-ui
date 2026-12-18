```tsx
'use client';

import classNames from 'classnames';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { useState } from 'react';

export default function Example() {
  const [step, setStep] = useState(0);

  return (
    <Stepper
      step={step}
      onStepChange={setStep}
      className={classNames('w-72')}
      aria-label='Шаги'
    >
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
    </Stepper>
  );
}
```