'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCardPressConstants } from '@/app/components/Card/constants/PageCardPress.constant';
import classNames from 'classnames';
import { Card } from '@mosuk/ui/components/Card';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCardPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>Press</Typography>

      <Demo>
        <PageCardPressPreview />
        <PageCardPressCode />
      </Demo>
    </Section>
  );
}

function PageCardPressPreview() {
  // 0. Данные
  const presses = PageCardPressConstants;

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
                <Card
                  variant='secondary'
                  press={item.press}
                  className={classNames('w-full max-w-80', 'cursor-pointer')}
                >
                  <Typography type='p1'>{item.press}</Typography>
                  <Typography type='p3'>Нажмите, чтобы сравнить</Typography>
                </Card>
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

function PageCardPressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Card
        variant='secondary'
        press='scale'
        className={classNames('w-80', 'cursor-pointer')}
      >
        <Typography type="p1">scale</Typography>
        <Typography type="p3">Нажмите, чтобы сравнить</Typography>
      </Card>

      <Card
        variant='secondary'
        press='highlight'
        className={classNames('w-80', 'cursor-pointer')}
      >
        <Typography type="p1">highlight</Typography>
        <Typography type="p3">Нажмите, чтобы сравнить</Typography>
      </Card>

      <Card
        variant='secondary'
        press='ripple'
        className={classNames('w-80', 'cursor-pointer')}
      >
        <Typography type="p1">ripple</Typography>
        <Typography type="p3">Нажмите, чтобы сравнить</Typography>
      </Card>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
