'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageHintAsConstants } from '@/app/components/Hint/constants/PageHintAs.constant';
import classNames from 'classnames';
import { Info } from 'lucide-react';
import { Hint } from '@mosuk/ui/components/Hint';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageHintAs() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='as' className='scroll-mt-14'>
        Полиморфность
      </Typography>

      <Demo>
        <PageHintAsPreview />
        <PageHintAsCode />
      </Demo>
    </Section>
  );
}

function PageHintAsPreview() {
  // 0. Данные
  const items = PageHintAsConstants;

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
          as
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {items.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Hint as={item.as} variant='primary'>
                  <Info aria-hidden strokeWidth={2} />
                  as={item.as}
                </Hint>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.asHint}
                </Typography>
              </div>
            </li>

            {index !== items.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageHintAsCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Hint as='p' variant='primary'>
        <Info aria-hidden strokeWidth={2} />
        as=p (по умолчанию)
      </Hint>

      <Hint as='span' variant='primary'>
        <Info aria-hidden strokeWidth={2} />
        as=span
      </Hint>

      <Hint as='div' variant='primary'>
        <Info aria-hidden strokeWidth={2} />
        as=div
      </Hint>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
