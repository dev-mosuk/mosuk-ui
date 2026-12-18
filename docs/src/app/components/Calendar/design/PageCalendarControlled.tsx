'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import {
  getLocalTimeZone,
  today,
  type DateValue,
} from '@internationalized/date';
import classNames from 'classnames';
import { useState } from 'react';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarControlled() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controlled' className='scroll-mt-14'>
        Controlled
      </Typography>

      <Demo>
        <PageCalendarControlledPreview />
        <PageCalendarControlledCode />
      </Demo>
    </Section>
  );
}

function PageCalendarControlledPreview() {
  // 0. Состояние
  const [value, setValue] = useState<DateValue | null>(
    today(getLocalTimeZone()),
  );

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames(
        'flex flex-col items-center justify-center gap-4',
        'h-96',
      )}
    >
      <PageCalendarShell
        selectionMode='single'
        value={value}
        onChange={(next) =>
          setValue(Array.isArray(next) ? (next[0] ?? null) : next)
        }
      />
      <Typography variant='tertiary' type='p2' className={classNames('text-xs')}>
        {value ? value.toString() : 'null'}
      </Typography>
    </Demo.Preview>
  );
}

function PageCalendarControlledCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const [value, setValue] = useState<DateValue | null>(
    today(getLocalTimeZone()),
  );

  return (
    <Calendar
      aria-label='Дата'
      variant='outline'
      value={value}
      onChange={setValue}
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
