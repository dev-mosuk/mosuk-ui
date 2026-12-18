'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageHintAnimationConstants } from '@/app/components/Hint/constants/PageHintAnimation.constant';
import classNames from 'classnames';
import { Info } from 'lucide-react';
import { Hint } from '@mosuk/ui/components/Hint';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageHintAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>
        Animation
      </Typography>

      <Demo>
        <PageHintAnimationPreview />
        <PageHintAnimationCode />
      </Demo>
    </Section>
  );
}

function PageHintAnimationPreview() {
  // 0. Данные
  const animations = PageHintAnimationConstants;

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
              <div className={classNames('w-full')}>
                <Hint variant='primary' animation={item.animation}>
                  <Info aria-hidden strokeWidth={2} />
                  animation={item.animation}
                </Hint>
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

function PageHintAnimationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Hint variant='primary' animation='none'>
        <Info aria-hidden strokeWidth={2} />
        animation=none
      </Hint>

      <Hint variant='primary' animation='shimmer'>
        <Info aria-hidden strokeWidth={2} />
        animation=shimmer
      </Hint>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
