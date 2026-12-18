'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { useState } from 'react';

type PageStepperMainProps = {
  code: string;
};

export default function PageStepperMain(props: PageStepperMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Stepper</Typography>

      <Demo>
        <PageStepperMainPreview />
        <PageStepperMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageStepperMainPreview() {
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
        className={classNames('w-72')}
      >
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
      </Stepper>
    </Demo.Preview>
  );
}

function PageStepperMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
