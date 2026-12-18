'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageEmptyAnimationConstants } from '@/app/components/Empty/constants/PageEmptyAnimation.constant';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageEmptyAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>
        Animation
      </Typography>

      <Demo>
        <PageEmptyAnimationPreview />
        <PageEmptyAnimationCode />
      </Demo>
    </Section>
  );
}

function PageEmptyAnimationPreview() {
  // 0. Данные
  const animations = PageEmptyAnimationConstants;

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
                <Empty
                  variant='secondary'
                  animation={item.animation}
                  className={classNames('w-full max-w-xl', 'h-56')}
                >
                  <Empty.Icon>
                    <Inbox strokeWidth={2} />
                  </Empty.Icon>
                  <Empty.Subject>{item.animation}</Empty.Subject>
                  <Empty.Comment>
                    {item.animation === 'shimmer'
                      ? 'Бегущий блик по поверхности'
                      : 'Без декоративной анимации'}
                  </Empty.Comment>
                </Empty>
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

function PageEmptyAnimationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Empty animation='none' className={classNames('h-56')}>
        <Empty.Icon>
          <Inbox strokeWidth={2} />
        </Empty.Icon>
        <Empty.Subject>none</Empty.Subject>
        <Empty.Comment>Без декоративной анимации</Empty.Comment>
      </Empty>

      <Empty animation='shimmer' className={classNames('h-56')}>
        <Empty.Icon>
          <Inbox strokeWidth={2} />
        </Empty.Icon>
        <Empty.Subject>shimmer</Empty.Subject>
        <Empty.Comment>Бегущий блик по поверхности</Empty.Comment>
      </Empty>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
