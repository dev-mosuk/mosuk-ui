'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSkeletonVariantConstants } from '@/app/components/Skeleton/constants/PageSkeletonVariant.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Skeleton } from '@mosuk/ui/components/Skeleton';
import { Fragment } from 'react/jsx-runtime';

export default function PageSkeletonVariant() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>Variants</Typography>

      <Demo>
        <PageSkeletonVariantPreview />
        <PageSkeletonVariantCode />
      </Demo>
    </Section>
  );
}

function PageSkeletonVariantPreview() {
  // 0. Данные
  const variants = PageSkeletonVariantConstants;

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
                <div className={classNames('flex flex-col', 'gap-2')}>
                  <Skeleton
                    variant={item.variant}
                    className={classNames('w-full h-4', 'rounded-full')}
                  />
                  <Skeleton
                    variant={item.variant}
                    className={classNames('w-4/5 h-4', 'rounded-full')}
                  />
                </div>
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

function PageSkeletonVariantCode() {
  // 0. Данные
  const code = `
const variants = ['primary', 'secondary'] as const;

export function Example() {
  return (
    <>
      {variants.map((variant, index) => (
        <div key={index} className={classNames('flex flex-col', 'gap-2')}>
          <Skeleton
            variant={variant}
            className={classNames('w-full h-4', 'rounded-full')}
          />
          <Skeleton
            variant={variant}
            className={classNames('w-4/5 h-4', 'rounded-full')}
          />
        </div>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
