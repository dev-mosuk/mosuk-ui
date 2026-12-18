'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSkeletonAnimationConstants } from '@/app/components/Skeleton/constants/PageSkeletonAnimation.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Skeleton } from '@mosuk/ui/components/Skeleton';
import { Fragment } from 'react/jsx-runtime';

export default function PageSkeletonAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>Animation</Typography>

      <Demo>
        <PageSkeletonAnimationPreview />
        <PageSkeletonAnimationCode />
      </Demo>
    </Section>
  );
}

function PageSkeletonAnimationPreview() {
  // 0. Данные
  const animations = PageSkeletonAnimationConstants;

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
          animation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {animations.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full', 'max-w-md')}>
                <div className={classNames('flex flex-col', 'gap-2')}>
                  <Skeleton
                    animation={item.animation}
                    className={classNames('w-full h-4', 'rounded-full')}
                  />
                  <Skeleton
                    animation={item.animation}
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
                  {item.animation}
                </Typography>
              </div>
            </li>

            {index !== animations.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageSkeletonAnimationCode() {
  // 0. Данные
  const code = `
const animations = ['shimmer', 'pulse'] as const;

export function Example() {
  return (
    <>
      {animations.map((animation, index) => (
        <div key={index} className={classNames('flex flex-col', 'gap-2')}>
          <Skeleton
            animation={animation}
            className={classNames('w-full h-4', 'rounded-full')}
          />
          <Skeleton
            animation={animation}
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
