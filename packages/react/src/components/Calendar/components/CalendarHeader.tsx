import type { HTMLAttributes } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Calendar/styles/styles.module.css';

export type CalendarHeaderProps = HTMLAttributes<HTMLDivElement>;

export function CalendarHeader({
  children,
  className,
  ...rest
}: CalendarHeaderProps) {
  return (
    <div
      {...rest}
      className={classNames('mosuk-calendar-header', styles.header, className)}
    >
      {children}
    </div>
  );
}
