'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '@mosuk/ui/components/Separator';

export default function PageTypographyAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>Animation</Typography>

      <Demo>
        <PageTypographyAnimationPreview />
        <PageTypographyAnimationCode />
      </Demo>
    </Section>
  );
}

const ITEMS = [
  { label: 'none', animation: 'none' as const },
  { label: 'shimmer', animation: 'shimmer' as const },
] as const;

function PageTypographyAnimationPreview() {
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
          animation
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {ITEMS.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Typography
                  type='p1'
                  animation={item.animation}
                  className={classNames('inline-block', 'px-1')}
                >
                  Almost before we knew it
                </Typography>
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

function PageTypographyAnimationCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <>
      <Typography type='p1' animation='none'>
        Almost before we knew it
      </Typography>
      <Typography
        type='p1'
        animation='shimmer'
        className={classNames('inline-block', 'px-1')}
      >
        Almost before we knew it
      </Typography>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
