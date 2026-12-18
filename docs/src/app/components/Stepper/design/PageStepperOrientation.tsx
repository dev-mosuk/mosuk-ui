'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { useState } from 'react';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageStepperOrientation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='orientation' className='scroll-mt-14'>Orientation</Typography>

      <Demo>
        <PageStepperOrientationPreview />
        <PageStepperOrientationCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'horizontal', orientation: 'horizontal' as const },
  { label: 'vertical', orientation: 'vertical' as const },
] as const;

function PageStepperOrientationPreview() {
  // 0. Состояние
  const [step, setStep] = useState(1);

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          orientation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div
                className={classNames(
                  'w-full',
                  'max-w-md',
                  item.orientation === 'vertical' && 'h-48',
                )}
              >
                <Stepper
                  step={step}
                  onStepChange={setStep}
                  orientation={item.orientation}
                  className={classNames(
                    item.orientation === 'vertical' && 'h-full',
                  )}
                >
                  <Stepper.Step />
                  <Stepper.Progress />
                  <Stepper.Step />
                  <Stepper.Progress />
                  <Stepper.Step />
                </Stepper>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.label}
                </Typography>
              </div>
            </li>

            {index !== ITEMS.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageStepperOrientationCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [step, setStep] = useState(1);

  return (
    <>
      <Stepper step={step} onStepChange={setStep} orientation='horizontal'>
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
      </Stepper>

      <div className={classNames('h-48')}>
        <Stepper
          step={step}
          onStepChange={setStep}
          orientation='vertical'
          className={classNames('h-full')}
        >
          <Stepper.Step />
          <Stepper.Progress />
          <Stepper.Step />
          <Stepper.Progress />
          <Stepper.Step />
        </Stepper>
      </div>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
