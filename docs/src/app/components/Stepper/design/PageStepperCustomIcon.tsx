'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Check, Package, Truck, Warehouse } from 'lucide-react';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { useState } from 'react';

export default function PageStepperCustomIcon() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='custom-icon' className='scroll-mt-14'>Custom Icon</Typography>

      <Demo>
        <PageStepperCustomIconPreview />
        <PageStepperCustomIconCode />
      </Demo>
    </Section>
  );
}

function PageStepperCustomIconPreview() {
  // 0. Состояние
  const [step, setStep] = useState(1);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Stepper
        step={step}
        onStepChange={setStep}
        className={classNames('w-80')}
      >
        <Stepper.Step>
          {step > 0 ? (
            <Check
              aria-hidden
              strokeWidth={2}
              className={classNames('size-3')}
            />
          ) : (
            <Warehouse
              aria-hidden
              strokeWidth={2}
              className={classNames('size-3')}
            />
          )}
        </Stepper.Step>
        <Stepper.Progress />
        <Stepper.Step>
          {step > 1 ? (
            <Check
              aria-hidden
              strokeWidth={2}
              className={classNames('size-3')}
            />
          ) : (
            <Package
              aria-hidden
              strokeWidth={2}
              className={classNames('size-3')}
            />
          )}
        </Stepper.Step>
        <Stepper.Progress />
        <Stepper.Step>
          <Truck aria-hidden strokeWidth={2} className={classNames('size-3')} />
        </Stepper.Step>
      </Stepper>
    </Demo.Preview>
  );
}

function PageStepperCustomIconCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [step, setStep] = useState(1);

  return (
    <Stepper step={step} onStepChange={setStep}>
      <Stepper.Step>
        {step > 0 ? (
          <Check aria-hidden strokeWidth={2} className={classNames('size-3')} />
        ) : (
          <Warehouse
            aria-hidden
            strokeWidth={2}
            className={classNames('size-3')}
          />
        )}
      </Stepper.Step>
      <Stepper.Progress />
      <Stepper.Step>
        {step > 1 ? (
          <Check aria-hidden strokeWidth={2} className={classNames('size-3')} />
        ) : (
          <Package
            aria-hidden
            strokeWidth={2}
            className={classNames('size-3')}
          />
        )}
      </Stepper.Step>
      <Stepper.Progress />
      <Stepper.Step>
        <Truck aria-hidden strokeWidth={2} className={classNames('size-3')} />
      </Stepper.Step>
    </Stepper>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
