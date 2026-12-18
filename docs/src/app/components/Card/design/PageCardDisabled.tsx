'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageCardDisabledConstants } from '@/app/components/Card/constants/PageCardDisabled.constant';
import classNames from 'classnames';
import { Card } from '@mosuk/ui/components/Card';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';

export default function PageCardDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>Disabled</Typography>

      <Demo>
        <PageCardDisabledPreview />
        <PageCardDisabledCode />
      </Demo>
    </Section>
  );
}

function PageCardDisabledPreview() {
  // 0. Данные
  const states = PageCardDisabledConstants;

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
                <Card
                  isDisabled={item.isDisabled || undefined}
                  className={classNames('w-full max-w-80')}
                >
                  <Typography type='p1'>{item.name}</Typography>
                  <Typography type='p3'>
                    {item.isDisabled
                      ? 'Opacity и без pointer-events'
                      : 'Обычное состояние'}
                  </Typography>
                </Card>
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

function PageCardDisabledCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <>
      <Card className={classNames('w-80')}>
        <Typography type="p1">Обычная</Typography>
        <Typography type="p3">Обычное состояние</Typography>
      </Card>

      <Card isDisabled className={classNames('w-80')}>
        <Typography type="p1">Disabled</Typography>
        <Typography type="p3">Opacity и без pointer-events</Typography>
      </Card>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
