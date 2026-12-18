'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageEmptyDisabledConstants } from '@/app/components/Empty/constants/PageEmptyDisabled.constant';
import classNames from 'classnames';
import { Inbox } from 'lucide-react';
import { Empty } from '@mosuk/ui/components/Empty';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageEmptyDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageEmptyDisabledPreview />
        <PageEmptyDisabledCode />
      </Demo>
    </Section>
  );
}

function PageEmptyDisabledPreview() {
  // 0. Данные
  const states = PageEmptyDisabledConstants;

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
          Prop
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-4')}>
        {states.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-center justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <Empty
                  isDisabled={item.isDisabled || undefined}
                  className={classNames('w-full max-w-xl', 'h-56')}
                >
                  <Empty.Icon>
                    <Inbox strokeWidth={2} />
                  </Empty.Icon>
                  <Empty.Subject>{item.name}</Empty.Subject>
                  <Empty.Comment>
                    {item.isDisabled
                      ? 'Opacity и без pointer-events'
                      : 'Обычное состояние'}
                  </Empty.Comment>
                  <Empty.Button>Добавить</Empty.Button>
                </Empty>
              </div>

              <div className={classNames('w-100')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.isDisabled ? `${item.prop}={true}` : 'default'}
                </Typography>
              </div>
            </li>

            {index !== states.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageEmptyDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Empty isDisabled={true} className={classNames('h-56')}>
      <Empty.Icon>
        <Inbox strokeWidth={2} />
      </Empty.Icon>
      <Empty.Subject>Disabled</Empty.Subject>
      <Empty.Comment>Opacity и без pointer-events</Empty.Comment>
      <Empty.Button>Добавить</Empty.Button>
    </Empty>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
