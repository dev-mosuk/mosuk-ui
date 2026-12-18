'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCardAnimationConstants } from '@/app/components/Card/constants/PageCardAnimation.constant';
import classNames from 'classnames';
import { Card } from '@mosuk/ui/components/Card';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCardAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>Animation</Typography>

      <Demo>
        <PageCardAnimationPreview />
        <PageCardAnimationCode />
      </Demo>
    </Section>
  );
}

function PageCardAnimationPreview() {
  // 0. Данные
  const animations = PageCardAnimationConstants;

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
                <Card
                  variant='secondary'
                  animation={item.animation}
                  className={classNames('w-full max-w-80')}
                >
                  <Typography type='p1'>{item.animation}</Typography>
                  <Typography type='p3'>
                    {item.animation === 'shimmer'
                      ? 'Бегущий блик по поверхности'
                      : 'Без декоративной анимации'}
                  </Typography>
                </Card>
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

function PageCardAnimationCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Card
        variant='secondary'
        animation='none'
        className={classNames('w-80')}
      >
        <Typography type="p1">none</Typography>
        <Typography type="p3">Без декоративной анимации</Typography>
      </Card>

      <Card
        variant='secondary'
        animation='shimmer'
        className={classNames('w-80')}
      >
        <Typography type="p1">shimmer</Typography>
        <Typography type="p3">Бегущий блик по поверхности</Typography>
      </Card>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
