'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import classNames from 'classnames';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarYearPicker() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='year-picker' className='scroll-mt-14'>
        YearPicker
      </Typography>

      <Demo>
        <PageCalendarYearPickerPreview />
        <PageCalendarYearPickerCode />
      </Demo>
    </Section>
  );
}

function PageCalendarYearPickerPreview() {
  // 0. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80')}
    >
      <PageCalendarShell withYearPicker />
    </Demo.Preview>
  );
}

function PageCalendarYearPickerCode() {
  // 0. Данные
  const code = `
export default function Example() {
  return (
    <Calendar aria-label='Дата' variant='outline'>
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.YearPickerTrigger>
          <Calendar.YearPickerTriggerHeading />
          <Calendar.YearPickerTriggerIndicator />
        </Calendar.YearPickerTrigger>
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
      <Calendar.YearPickerGrid>
        <Calendar.YearPickerGridBody>
          {(values) => <Calendar.YearPickerCell year={values.year} />}
        </Calendar.YearPickerGridBody>
      </Calendar.YearPickerGrid>
    </Calendar>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
