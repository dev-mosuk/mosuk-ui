'use client';
import type { CalendarHeadingProps as RacCalendarHeadingProps } from 'react-aria-components/Calendar';
import classNames from 'classnames';
import React from 'react';
import { CalendarHeading as CalendarHeadingPrimitive } from 'react-aria-components/Calendar';
import styles from '@/components/Calendar/styles/styles.module.css';

export type CalendarHeadingProps = RacCalendarHeadingProps;

export function CalendarHeading({ className, ...rest }: CalendarHeadingProps) {
  return (
    <CalendarHeadingPrimitive
      {...rest}
      className={classNames(
        'mosuk-calendar-heading',
        styles.heading,
        className,
      )}
    />
  );
}
