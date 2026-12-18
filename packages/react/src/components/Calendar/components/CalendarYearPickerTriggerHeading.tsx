'use client';
import type { HTMLAttributes, ReactNode } from 'react';
import type { CalendarHeadingProps } from 'react-aria/useCalendar';
import type { CalendarYearPickerTriggerContextProps } from '@/components/Calendar/contexts/CalendarYearPickerTrigger.context';
import classNames from 'classnames';
import React from 'react';
import { useCalendarHeading } from 'react-aria/useCalendar';
import { useCalendarYearPickerTrigger } from '@/components/Calendar/contexts/CalendarYearPickerTrigger.context';
import { useCalendarState } from '@/components/Calendar/hooks/useCalendar.hook';
import styles from '@/components/Calendar/styles/styles.module.css';

export interface CalendarYearPickerTriggerHeadingProps
  extends
    Omit<HTMLAttributes<HTMLSpanElement>, 'children'>,
    Pick<CalendarHeadingProps, 'format' | 'offset'> {
  children?:
    | ReactNode
    | ((values: CalendarYearPickerTriggerContextProps) => ReactNode);
}

export function CalendarYearPickerTriggerHeading({
  children,
  className,
  format,
  offset,
  ...rest
}: CalendarYearPickerTriggerHeadingProps) {
  const values = useCalendarYearPickerTrigger();
  const state = useCalendarState();
  const heading = useCalendarHeading({ format, offset }, state);

  return (
    <span
      {...rest}
      className={classNames(
        'mosuk-calendar-year-picker-heading',
        styles.yearHeading,
        className,
      )}
    >
      {typeof children === 'function' ? children(values) : children || heading}
    </span>
  );
}
