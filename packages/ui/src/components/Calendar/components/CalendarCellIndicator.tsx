import type { HTMLAttributes } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Calendar/styles/styles.module.css';

export type CalendarCellIndicatorProps = HTMLAttributes<HTMLSpanElement>;

export function CalendarCellIndicator({
  className,
  ...rest
}: CalendarCellIndicatorProps) {
  return (
    <span
      {...rest}
      aria-hidden='true'
      className={classNames(
        'mosuk-calendar-cell-indicator',
        styles.indicator,
        className,
      )}
    />
  );
}
