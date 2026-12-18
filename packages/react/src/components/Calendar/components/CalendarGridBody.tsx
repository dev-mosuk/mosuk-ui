'use client';
import type { CalendarGridBodyProps as RacCalendarGridBodyProps } from 'react-aria-components/Calendar';
import classNames from 'classnames';
import React from 'react';
import { CalendarGridBody as CalendarGridBodyPrimitive } from 'react-aria-components/Calendar';
import { CalendarDayViewGridBody } from '@/components/Calendar/components/CalendarDayViewGridBody';
import { useCalendarDayView } from '@/components/Calendar/hooks/useCalendar.hook';
import styles from '@/components/Calendar/styles/styles.module.css';

export type CalendarGridBodyProps = RacCalendarGridBodyProps;

export function CalendarGridBody({
  children,
  className,
  ...rest
}: CalendarGridBodyProps) {
  const dayView = useCalendarDayView();
  const bodyClassName = classNames(
    'mosuk-calendar-grid-body',
    styles.gridBody,
    className,
  );

  if (dayView && dayView.days >= 7) {
    return (
      <CalendarDayViewGridBody
        className={bodyClassName}
        firstDayOfWeek={dayView.firstDayOfWeek}
        visibleRange={dayView.visibleRange}
      >
        {children}
      </CalendarDayViewGridBody>
    );
  }

  return (
    <CalendarGridBodyPrimitive {...rest} className={bodyClassName}>
      {children}
    </CalendarGridBodyPrimitive>
  );
}
