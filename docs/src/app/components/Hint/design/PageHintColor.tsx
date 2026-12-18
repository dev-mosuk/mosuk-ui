'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageHintColorConstants } from '@/app/components/Hint/constants/PageHintColor.constant';
import classNames from 'classnames';
import { Info } from 'lucide-react';
import { Hint } from '@mosuk/ui/components/Hint';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageHintColor() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='variant' className='scroll-mt-14'>
        Variant
      </Typography>

      <Demo>
        <PageHintColorPreview />
        <PageHintColorCode />
      </Demo>
    </Section>
  );
}

function PageHintColorPreview() {
  // 0. Данные
  const colors = PageHintColorConstants;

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
        {colors.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Hint variant={item.color}>
                  <Info aria-hidden strokeWidth={2} />
                  variant={item.color}
                </Hint>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.color}
                </Typography>
              </div>
            </li>

            {index !== colors.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageHintColorCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Hint variant='primary'>
        <Info aria-hidden strokeWidth={2} />
        color=primary
      </Hint>

      <Hint variant='green'>
        <Info aria-hidden strokeWidth={2} />
        color=green
      </Hint>

      <Hint variant='red'>
        <Info aria-hidden strokeWidth={2} />
        color=red
      </Hint>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
