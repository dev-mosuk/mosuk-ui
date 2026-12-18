'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCounterAnimationConstants } from '@/app/components/Counter/constants/PageCounterAnimation.constant';
import classNames from 'classnames';
import { Counter } from '@mosuk/ui/components/Counter';
import { Separator } from '@mosuk/ui/components/Separator';
import { useEffect, useState } from 'react';
import { Fragment } from 'react/jsx-runtime';

export default function PageCounterAnimation() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='animation' className='scroll-mt-14'>Animation</Typography>

      <Demo>
        <PageCounterAnimationPreview />
        <PageCounterAnimationCode />
      </Demo>
    </Section>
  );
}

function PageCounterAnimationPreview() {
  // 0. Данные
  const animations = PageCounterAnimationConstants;
  const [count, setCount] = useState(3);

  // 1. Эффекты
  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((current) => (current >= 12 ? 3 : current + 1));
    }, 1600);

    return () => window.clearInterval(id);
  }, []);

  // 2. Рендер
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
                <Counter
                  className={classNames('text-2xl')}
                  value={count}
                  animation={item.animation}
                />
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

function PageCounterAnimationCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const value = 12990;

  return (
    <>
      <Counter className={classNames('text-2xl')} value={value} />
      <Counter
        className={classNames('text-2xl')}
        value={value}
        animation='flip'
      />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
