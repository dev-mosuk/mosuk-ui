'use client';

import classNames from 'classnames';
import React from 'react';
import { CalendarGrid as CalendarGridPrimitive } from 'react-aria-components/Calendar';

import type { CalendarGridProps } from '@/components/Calendar/components/grid/component.interface';
import { CALENDAR_DEFAULT_WEEKDAY_STYLE } from '@/components/Calendar/constants/component.constants';
import { useCalendarDayView } from '@/components/Calendar/hooks/hook';
import { CalendarDayViewContext } from '@/components/Calendar/contexts/day-view/context';
import styles from '@/components/Calendar/styles/styles.module.css';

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
