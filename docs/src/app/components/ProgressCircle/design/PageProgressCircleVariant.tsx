'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageProgressCircleVariantConstants } from '@/app/components/ProgressCircle/constants/PageProgressCircleVariant.constant';
import classNames from 'classnames';
import { ProgressCircle } from '@mosuk/ui/components/ProgressCircle';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageProgressCircleVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageProgressCircleVariantPreview />
        <PageProgressCircleVariantCode />
      </Demo>
    </Section>
  );
}

function PageProgressCircleVariantPreview() {
  // 0. Данные
  const variants = PageProgressCircleVariantConstants;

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
              <div className={classNames('w-full')}>
                <ProgressCircle
                  value={60}
                  size={12}
                  variant={item.variant}
                  aria-label={item.variant}
                >
                  <ProgressCircle.Indicator />
                </ProgressCircle>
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

function PageProgressCircleVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary', 'tertiary', 'outline'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <ProgressCircle
          key={index}
          value={60}
          size={12}
          variant={variant}
          aria-label={variant}
        >
          <ProgressCircle.Indicator />
        </ProgressCircle>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
