'use client';
import type { CalendarCellProps as RacCalendarCellProps } from 'react-aria-components/Calendar';
import React from 'react';
import { CalendarCell as CalendarCellPrimitive } from 'react-aria-components/Calendar';
import styles from '@/components/Calendar/styles/styles.module.css';
import { calendarClassName } from '@/components/Calendar/utilities/calendar.util';

export type CalendarCellProps = RacCalendarCellProps;

export function CalendarCell({
  children,
  className,
  ...rest
}: CalendarCellProps) {
  return (
    <CalendarCellPrimitive
      {...rest}
      className={calendarClassName(
        className,
        'mosuk-calendar-cell',
        styles.cell,
      )}
    >
      {(values) => {
        if (typeof children === 'function') {
          return children(values);
        }

        return children || values.formattedDate;
      }}
    </CalendarCellPrimitive>
  );
}
