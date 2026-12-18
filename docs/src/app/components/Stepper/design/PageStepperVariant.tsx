'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageStepperVariantConstants } from '@/app/components/Stepper/constants/PageStepperVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { Fragment } from 'react/jsx-runtime';

export default function PageStepperVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageStepperVariantPreview />
        <PageStepperVariantCode />
      </Demo>
    </Section>
  );
}

function PageStepperVariantPreview() {
  // 0. Данные
  const variants = PageStepperVariantConstants;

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
          variant
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {variants.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <Stepper defaultStep={1} variant={item.variant}>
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
                  {item.variant}
                </Typography>
              </div>
            </li>

            {index !== variants.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageStepperVariantCode() {
  // 0. Данные
  const code = `
const variants = ['outline', 'fill'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <Stepper key={index} defaultStep={1} variant={variant}>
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
