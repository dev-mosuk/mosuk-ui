'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageEmptyPressConstants } from '@/app/components/Empty/constants/PageEmptyPress.constant';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageEmptyPress() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='press' className='scroll-mt-14'>
        Press
      </Typography>

      <Demo>
        <PageEmptyPressPreview />
        <PageEmptyPressCode />
      </Demo>
    </Section>
  );
}

function PageEmptyPressPreview() {
  // 0. Данные
  const presses = PageEmptyPressConstants;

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
                <Empty
                  variant='secondary'
                  press={item.press}
                  className={classNames(
                    'w-full max-w-xl',
                    'h-56',
                    'cursor-pointer',
                  )}
                >
                  <Empty.Icon>
                    <Inbox strokeWidth={2} />
                  </Empty.Icon>
                  <Empty.Subject>{item.press}</Empty.Subject>
                  <Empty.Comment>Нажмите, чтобы сравнить</Empty.Comment>
                </Empty>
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

function PageEmptyPressCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Empty
      press='scale'
      className={classNames('h-56', 'cursor-pointer')}
    >
      <Empty.Icon>
        <Inbox strokeWidth={2} />
      </Empty.Icon>
      <Empty.Subject>scale</Empty.Subject>
      <Empty.Comment>Нажмите, чтобы сравнить</Empty.Comment>
    </Empty>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
