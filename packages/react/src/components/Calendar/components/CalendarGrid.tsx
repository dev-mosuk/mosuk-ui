'use client';
import type { CalendarGridProps as RacCalendarGridProps } from 'react-aria-components/Calendar';
import classNames from 'classnames';
import React from 'react';
import { CalendarGrid as CalendarGridPrimitive } from 'react-aria-components/Calendar';
import { CALENDAR_DEFAULT_WEEKDAY_STYLE } from '@/components/Calendar/constants/Calendar.constant';
import { useCalendarDayView } from '@/components/Calendar/hooks/useCalendar.hook';
import { CalendarDayViewContext } from '@/components/Calendar/contexts/CalendarDayView.context';
import styles from '@/components/Calendar/styles/styles.module.css';

export type CalendarGridProps = RacCalendarGridProps;

export function CalendarGrid({
  children,
  className,
  weekdayStyle = CALENDAR_DEFAULT_WEEKDAY_STYLE,
  ...rest
}: CalendarGridProps) {
  const dayView = useCalendarDayView();
  const grid = (
    <CalendarGridPrimitive
      {...rest}
      className={classNames('mosuk-calendar-grid', styles.grid, className)}
      data-slot='calendar-grid'
      weekdayStyle={weekdayStyle}
    >
      {children}
    </CalendarGridPrimitive>
  );

  if (!dayView) {
    return grid;
  }

  return (
    <CalendarDayViewContext.Provider value={{ ...dayView, weekdayStyle }}>
      {grid}
    </CalendarDayViewContext.Provider>
  );
}
