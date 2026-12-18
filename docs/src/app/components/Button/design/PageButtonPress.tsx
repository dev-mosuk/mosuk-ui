'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageButtonPressConstants } from '@/app/components/Button/constants/PageButtonPress.constant';
import classNames from 'classnames';
import { Button } from '@mosuk/ui/components/Button';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageButtonPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>
        Press
      </Typography>

      <Demo>
        <PageButtonPressPreview />
        <PageButtonPressCode />
      </Demo>
    </Section>
  );
}

function PageButtonPressPreview() {
  // 0. Данные
  const presses = PageButtonPressConstants;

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
                <Button size={8} variant='primary' press={item.press}>
                  {item.press}
                </Button>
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

function PageButtonPressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Button size={8} variant='primary' press='scale'>
        scale
      </Button>

      <Button size={8} variant='primary' press='highlight'>
        highlight
      </Button>

      <Button size={8} variant='primary' press='ripple'>
        ripple
      </Button>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
