'use client';
import type { CalendarHeaderCellProps as RacCalendarHeaderCellProps } from 'react-aria-components/Calendar';
import classNames from 'classnames';
import React from 'react';
import { CalendarHeaderCell as CalendarHeaderCellPrimitive } from 'react-aria-components/Calendar';
import styles from '@/components/Calendar/styles/styles.module.css';

export type CalendarHeaderCellProps = RacCalendarHeaderCellProps;

export function CalendarHeaderCell({
  className,
  ...rest
}: CalendarHeaderCellProps) {
  return (
    <CalendarHeaderCellPrimitive
      {...rest}
      className={classNames(
        'mosuk-calendar-header-cell',
        styles.headerCell,
        className,
      )}
    />
  );
}
