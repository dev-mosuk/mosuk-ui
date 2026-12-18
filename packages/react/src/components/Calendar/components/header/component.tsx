import classNames from 'classnames';
import React from 'react';

import type { CalendarHeaderProps } from '@/components/Calendar/components/header/component.interface';
import styles from '@/components/Calendar/styles/styles.module.css';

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
