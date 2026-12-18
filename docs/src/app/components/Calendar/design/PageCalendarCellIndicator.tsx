'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import PageCalendarShell from '@/app/components/Calendar/design/PageCalendarShell';
import { getLocalTimeZone, today } from '@internationalized/date';
import classNames from 'classnames';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarCellIndicator() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='cell-indicator' className='scroll-mt-14'>
        CellIndicator
      </Typography>

      <Demo>
        <PageCalendarCellIndicatorPreview />
        <PageCalendarCellIndicatorCode />
      </Demo>
    </Section>
  );
}

function PageCalendarCellIndicatorPreview() {
  // 0. Данные
  const now = today(getLocalTimeZone());
  const marked = new Set([
    now.add({ days: 1 }).toString(),
    now.add({ days: 4 }).toString(),
    now.add({ days: 9 }).toString(),
  ]);

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'h-80')}
    >
      <PageCalendarShell
        defaultValue={now}
        renderCell={(date) => (
          <Calendar.Cell date={date}>
            {({ formattedDate }) => (
              <>
                {formattedDate}
                {marked.has(date.toString()) ? (
                  <Calendar.CellIndicator />
                ) : null}
              </>
            )}
          </Calendar.Cell>
        )}
      />
    </Demo.Preview>
  );
}

function PageCalendarCellIndicatorCode() {
  // 0. Данные
  const code = `
export default function Example() {
  const now = today(getLocalTimeZone());
  const marked = new Set([
    now.add({ days: 1 }).toString(),
    now.add({ days: 4 }).toString(),
    now.add({ days: 9 }).toString(),
  ]);

  return (
    <Calendar aria-label='Дата' variant='outline' defaultValue={now}>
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
          {(date) => (
            <Calendar.Cell date={date}>
              {({ formattedDate }) => (
                <>
                  {formattedDate}
                  {marked.has(date.toString()) ? (
                    <Calendar.CellIndicator />
                  ) : null}
                </>
              )}
            </Calendar.Cell>
          )}
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
