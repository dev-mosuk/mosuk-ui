'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import { getLocalTimeZone, today } from '@internationalized/date';
import classNames from 'classnames';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarBounds() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='bounds' className='scroll-mt-14'>
        Bounds
      </Typography>

      <Demo>
        <PageCalendarBoundsPreview />
        <PageCalendarBoundsCode />
      </Demo>
    </Section>
  );
}

function PageCalendarBoundsPreview() {
  // 0. Данные
  const now = today(getLocalTimeZone());
  const minValue = now.subtract({ days: 3 });
  const maxValue = now.add({ days: 14 });

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80')}
    >
      <PageCalendarShell
        minValue={minValue}
        maxValue={maxValue}
        defaultValue={now}
      />
    </Demo.Preview>
  );
}

function PageCalendarBoundsCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const now = today(getLocalTimeZone());

  return (
    <Calendar
      aria-label='Дата'
      variant='outline'
      minValue={now.subtract({ days: 3 })}
      maxValue={now.add({ days: 14 })}
      defaultValue={now}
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
