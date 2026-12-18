'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageHintPressConstants } from '@/app/components/Hint/constants/PageHintPress.constant';
import classNames from 'classnames';
import { Info } from 'lucide-react';
import { Hint } from '@mosuk/ui/components/Hint';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageHintPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>
        Press
      </Typography>

      <Demo>
        <PageHintPressPreview />
        <PageHintPressCode />
      </Demo>
    </Section>
  );
}

function PageHintPressPreview() {
  // 0. Данные
  const presses = PageHintPressConstants;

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
                <Hint
                  variant='secondary'
                  press={item.press}
                  className={classNames(
                    'inline-flex',
                    'px-2 py-1',
                    'rounded-lg',
                    'cursor-pointer',
                    'select-none',
                  )}
                >
                  <Info aria-hidden strokeWidth={2} />
                  press={item.press}
                </Hint>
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

function PageHintPressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Hint variant='secondary' press='scale'>
        <Info aria-hidden strokeWidth={2} />
        press=scale
      </Hint>

      <Hint variant='secondary' press='highlight'>
        <Info aria-hidden strokeWidth={2} />
        press=highlight
      </Hint>

      <Hint variant='secondary' press='ripple'>
        <Info aria-hidden strokeWidth={2} />
        press=ripple
      </Hint>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
