'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageStepperSizeConstants } from '@/app/components/Stepper/constants/PageStepperSize.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Stepper } from '@mosuk/ui/components/Stepper';
import { Fragment } from 'react/jsx-runtime';

export default function PageStepperSize() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='size' className='scroll-mt-14'>Sizes</Typography>

      <Demo>
        <PageStepperSizePreview />
        <PageStepperSizeCode />
      </Demo>
    </Section>
  );
}

function PageStepperSizePreview() {
  // 0. Данные
  const sizes = PageStepperSizeConstants;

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
          size
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {sizes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <Stepper defaultStep={1} size={item.size}>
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
                  {`size={${item.size}}`}
                </Typography>
              </div>
            </li>

            {index !== sizes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageStepperSizeCode() {
  // 0. Данные
  const code = `
const sizes = [4, 6, 8] as const;

export function Example() {
  return (
    <>
      {sizes.map((size, index) => (
        <Stepper key={index} defaultStep={1} size={size}>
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
