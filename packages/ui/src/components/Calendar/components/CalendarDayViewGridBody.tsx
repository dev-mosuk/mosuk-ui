'use client';
import type { CalendarDate, DateValue } from '@internationalized/date';
import type { ReactElement } from 'react';
import type { CalendarDayOfWeek } from '@/components/Calendar/utilities/calendar.util';
import React, { cloneElement, useMemo } from 'react';
import { useLocale } from 'react-aria-components/I18nProvider';
import { getDayViewGridRows } from '@/components/Calendar/utilities/calendar.util';

export interface CalendarDayViewGridBodyProps {
  children: (date: CalendarDate) => ReactElement;
  className?: string;
  firstDayOfWeek?: CalendarDayOfWeek;
  visibleRange: { end: DateValue; start: DateValue };
}

export function CalendarDayViewGridBody({
  children,
  className,
  firstDayOfWeek,
  visibleRange,
}: CalendarDayViewGridBodyProps) {
  const { locale } = useLocale();
  const rows = useMemo(
    () =>
      getDayViewGridRows(
        visibleRange.start,
        visibleRange.end,
        locale,
        firstDayOfWeek,
      ),
    [firstDayOfWeek, locale, visibleRange.end, visibleRange.start],
  );

  return (
    <tbody className={className}>
      {rows.map((row, weekIndex) => (
        <tr key={weekIndex}>
          {row.map((date, dayIndex) =>
            date ? (
              cloneElement(children(date as CalendarDate), { key: dayIndex })
            ) : (
              <td key={dayIndex} />
            ),
          )}
        </tr>
      ))}
    </tbody>
  );
}
