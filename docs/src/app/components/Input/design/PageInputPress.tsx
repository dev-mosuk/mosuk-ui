'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageInputPressConstants } from '@/app/components/Input/constants/PageInputPress.constant';
import classNames from 'classnames';
import { Input } from '@mosuk/ui/components/Input';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageInputPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>Press</Typography>

      <Demo>
        <PageInputPressPreview />
        <PageInputPressCode />
      </Demo>
    </Section>
  );
}

function PageInputPressPreview() {
  // 0. Данные
  const presses = PageInputPressConstants;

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
                <Input
                  size={9}
                  variant='outline'
                  press={item.press}
                  placeholder={item.press}
                  className={classNames('w-64')}
                />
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

function PageInputPressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Input size={9} variant='outline' press='scale' placeholder='scale' />
      <Input size={9} variant='outline' press='highlight' placeholder='highlight' />
      <Input size={9} variant='outline' press='ripple' placeholder='ripple' />
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
