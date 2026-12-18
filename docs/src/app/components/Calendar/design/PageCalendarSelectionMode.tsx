'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import { PageCalendarSelectionModeConstants } from '@/app/components/Calendar/constants/PageCalendarSelectionMode.constant';
import { getLocalTimeZone, today } from '@internationalized/date';
import classNames from 'classnames';
import { Separator } from '@mosuk/ui/components/Separator';
import { Fragment } from 'react/jsx-runtime';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarSelectionMode() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='selection-mode' className='scroll-mt-14'>
        SelectionMode
      </Typography>

      <Demo>
        <PageCalendarSelectionModePreview />
        <PageCalendarSelectionModeCode />
      </Demo>
    </Section>
  );
}

function PageCalendarSelectionModePreview() {
  // 0. Данные
  const modes = PageCalendarSelectionModeConstants;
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
          selectionMode
        </Typography>
      </article>

      <Separator />

      <ul className={classNames('flex flex-col gap-6')}>
        {modes.map((item, index) => (
          <Fragment key={index}>
            <li
              className={classNames('flex items-start justify-between gap-4')}
            >
              <div className={classNames('w-full')}>
                <PageCalendarShell
                  selectionMode={item.selectionMode}
                  defaultValue={
                    item.selectionMode === 'multiple'
                      ? [now, now.add({ days: 2 })]
                      : now
                  }
                />
              </div>

              <div className={classNames('w-100 pt-2')}>
                <Typography
                  variant='tertiary'
                  type='p2'
                  className={classNames('text-xs')}
                >
                  {item.selectionMode}
                </Typography>
              </div>
            </li>

            {index !== modes.length - 1 && <Separator />}
          </Fragment>
        ))}
      </ul>
    </Demo.Preview>
  );
}

function PageCalendarSelectionModeCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const now = today(getLocalTimeZone());

  return (
    <Calendar
      aria-label='Дата'
      variant='outline'
      selectionMode='multiple'
      defaultValue={[now, now.add({ days: 2 })]}
    >
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.Heading />
        <Calendar.NavButton slot='next' />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader>
          {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
        </Calendar.GridHeader>
        <Calendar.GridBody>
          {(date) => <Calendar.Cell date={date} />}
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
