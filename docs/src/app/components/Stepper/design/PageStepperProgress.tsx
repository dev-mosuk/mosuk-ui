'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageStepperProgress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='progress' className='scroll-mt-14'>Progress</Typography>

      <Demo>
        <PageStepperProgressPreview />
        <PageStepperProgressCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'auto', progress: undefined },
  { label: 'progress={0.5}', progress: 0.5 },
] as const;

function PageStepperProgressPreview() {
  // 0. Рендер
  return (
    <Demo.Preview className={classNames('flex flex-col gap-3')}>
      <article
        className={classNames('flex items-center justify-between gap-4')}
      >
        <Typography variant='tertiary' type='p2' className={classNames('w-full')}>
          Просмотр
        </Typography>
        <Typography variant='tertiary' type='p2' className={classNames('w-100')}>
          progress
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <Stepper defaultStep={1}>
                  <Stepper.Step />
                  <Stepper.Progress progress={item.progress} />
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

function PageStepperProgressCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Stepper defaultStep={1}>
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
      </Stepper>

      <Stepper defaultStep={1}>
        <Stepper.Step />
        <Stepper.Progress progress={0.5} />
        <Stepper.Step />
        <Stepper.Progress />
        <Stepper.Step />
      </Stepper>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
