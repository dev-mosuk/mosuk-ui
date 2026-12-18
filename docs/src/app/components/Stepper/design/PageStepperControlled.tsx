'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { useState } from 'react';

export default function PageStepperControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>Controlled</Typography>

      <Demo>
        <PageStepperControlledPreview />
        <PageStepperControlledCode />
      </Demo>
    </Section>
  );
}

function PageStepperControlledPreview() {
  // 0. Состояние
  const [step, setStep] = useState(0);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3', 'p-6')}>
      <Typography variant='tertiary' type='p2' className={classNames('text-xs')}>
        {`step={${step}} - клик по шагу`}
      </Typography>

      <Stepper
        step={step}
        onStepChange={setStep}
        className={classNames('w-full', 'max-w-md')}
      >
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
      </Stepper>
    </Demo.Preview>
  );
}

function PageStepperControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [step, setStep] = useState(0);

  return (
    <Stepper step={step} onStepChange={setStep}>
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
      <Stepper.Progress />
      <Stepper.Step />
    </Stepper>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
