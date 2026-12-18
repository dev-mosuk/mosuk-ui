'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageStepperStrokeConstants } from '@/app/components/Stepper/constants/PageStepperStroke.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { Fragment } from 'react/jsx-runtime';

export default function PageStepperStroke() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='stroke' className='scroll-mt-14'>Stroke</Typography>

      <Demo>
        <PageStepperStrokePreview />
        <PageStepperStrokeCode />
      </Demo>
    </Section>
  );
}

function PageStepperStrokePreview() {
  // 0. Данные
  const strokes = PageStepperStrokeConstants;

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
          stroke
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {strokes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <Stepper defaultStep={1} stroke={item.stroke}>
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
                  {`stroke={${item.stroke}}`}
                </Typography>
              </div>
            </li>

            {index !== strokes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageStepperStrokeCode() {
  // 0. Данные
  const code = `
const strokes = [1, 2, 3] as const;

export function Example() {
  return (
    <>
      {strokes.map((stroke, index) => (
        <Stepper key={index} defaultStep={1} stroke={stroke}>
          <Stepper.Step />
          <Stepper.Progress />
          <Stepper.Step />
          <Stepper.Progress />
          <Stepper.Step />
        </Stepper>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
