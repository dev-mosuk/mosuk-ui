'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import {
  getLocalTimeZone,
  isWeekend,
  today,
} from '@internationalized/date';
import classNames from 'classnames';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarUnavailable() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='unavailable' className='scroll-mt-14'>
        Unavailable
      </Typography>

      <Demo>
        <PageCalendarUnavailablePreview />
        <PageCalendarUnavailableCode />
      </Demo>
    </Section>
  );
}

function PageCalendarUnavailablePreview() {
  // 0. Данные
  const now = today(getLocalTimeZone());

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80')}
    >
      <PageCalendarShell
        defaultValue={now}
        isDateUnavailable={(date) => isWeekend(date, 'ru-RU')}
      />
    </Demo.Preview>
  );
}

function PageCalendarUnavailableCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const now = today(getLocalTimeZone());

  return (
    <Calendar
      aria-label='Дата'
      variant='outline'
      defaultValue={now}
      isDateUnavailable={(date) => isWeekend(date, 'ru-RU')}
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
