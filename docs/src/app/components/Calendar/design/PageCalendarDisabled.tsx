'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import { PageCalendarDisabledConstants } from '@/app/components/Calendar/constants/PageCalendarDisabled.constant';
import { getLocalTimeZone, today } from '@internationalized/date';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarDisabled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='disabled' className='scroll-mt-14'>
        Disabled
      </Typography>

      <Demo>
        <PageCalendarDisabledPreview />
        <PageCalendarDisabledCode />
      </Demo>
    </Section>
  );
}

function PageCalendarDisabledPreview() {
  // 0. Данные
  const states = PageCalendarDisabledConstants;
  const now = today(getLocalTimeZone());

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

      <ul className={classNames('flex flex-col gap-6')}>
        {states.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <PageCalendarShell
                  defaultValue={now}
                  isDisabled={item.isDisabled || undefined}
                  isReadOnly={item.isReadOnly || undefined}
                />
              </div>

              <div className={classNames('w-100 pt-2')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.prop === 'default'
                    ? 'default'
                    : `${item.prop}={true}`}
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

function PageCalendarDisabledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const now = today(getLocalTimeZone());

  return (
    <>
      <Calendar
        aria-label='Дата'
        variant='outline'
        defaultValue={now}
        isDisabled
      >
        {/* Header + Grid */}
      </Calendar>

      <Calendar
        aria-label='Дата'
        variant='outline'
        defaultValue={now}
        isReadOnly
      >
        {/* Header + Grid */}
      </Calendar>
    </>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
