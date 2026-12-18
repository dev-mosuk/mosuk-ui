'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageTypographyPressConstants } from '@/app/components/Typography/constants/PageTypographyPress.constant';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageTypographyPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>Press</Typography>

      <Demo>
        <PageTypographyPressPreview />
        <PageTypographyPressCode />
      </Demo>
    </Section>
  );
}

function PageTypographyPressPreview() {
  // 0. Данные
  const presses = PageTypographyPressConstants;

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
          press
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {presses.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Typography
                  type='p2'
                  press={item.press}
                  className={classNames(
                    'inline-block',
                    'px-3 py-1',
                    'rounded-lg',
                    'cursor-pointer',
                    'select-none',
                  )}
                >
                  {item.press}
                </Typography>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.press}
                </Typography>
              </div>
            </li>

            {index !== presses.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageTypographyPressCode() {
  // 0. Данные
  const code = `
const presses = ['scale', 'highlight', 'ripple'] as const;

export function Example() {
  return (
    <>
      {presses.map((press, index) => (
        <Typography
          key={index}
          type='p2'
          press={press}
          className={classNames(
            'inline-block',
            'px-3 py-1',
            'rounded-lg',
            'cursor-pointer',
            'select-none',
          )}
        >
          {press}
        </Typography>
      ))}
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
