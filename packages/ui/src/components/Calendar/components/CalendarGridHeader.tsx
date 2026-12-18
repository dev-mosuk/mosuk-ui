'use client';
import type { CalendarGridHeaderProps as RacCalendarGridHeaderProps } from 'react-aria-components/Calendar';
import classNames from 'classnames';
import React from 'react';
import { CalendarGridHeader as CalendarGridHeaderPrimitive } from 'react-aria-components/Calendar';
import { CalendarDayViewGridHeader } from '@/components/Calendar/components/CalendarDayViewGridHeader';
import { useCalendarDayView } from '@/components/Calendar/hooks/useCalendar.hook';
import styles from '@/components/Calendar/styles/styles.module.css';

export type CalendarGridHeaderProps = RacCalendarGridHeaderProps;

export function CalendarGridHeader({
  children,
  className,
  ...rest
}: CalendarGridHeaderProps) {
  const dayView = useCalendarDayView();
  const headerClassName = classNames(
    'mosuk-calendar-grid-header',
    styles.gridHeader,
    className,
  );

  if (dayView && dayView.days >= 7) {
    return (
      <CalendarDayViewGridHeader
        className={headerClassName}
        firstDayOfWeek={dayView.firstDayOfWeek}
        timeZone={dayView.timeZone}
        visibleRange={dayView.visibleRange}
        weekdayStyle={dayView.weekdayStyle}
      >
        {children}
      </CalendarDayViewGridHeader>
    );
  }

  return (
    <CalendarGridHeaderPrimitive {...rest} className={headerClassName}>
      {children}
    </CalendarGridHeaderPrimitive>
  );
}
