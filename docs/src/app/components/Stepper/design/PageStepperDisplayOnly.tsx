'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Stepper } from '@mosuk/ui/components/Stepper';

export default function PageStepperDisplayOnly() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='display-only' className='scroll-mt-14'>Display Only</Typography>

      <Demo>
        <PageStepperDisplayOnlyPreview />
        <PageStepperDisplayOnlyCode />
      </Demo>
    </Section>
  );
}

function PageStepperDisplayOnlyPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-48', 'p-6')}
    >
      <Stepper defaultStep={2} className={classNames('w-72')}>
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

function PageStepperDisplayOnlyCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Stepper defaultStep={2}>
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
