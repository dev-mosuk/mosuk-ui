import type { HTMLAttributes, ReactNode } from 'react';
import type { CalendarYearPickerTriggerContextProps } from '@/components/Calendar/contexts/CalendarYearPickerTrigger.context';
import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import React from 'react';
import { useCalendarYearPickerTrigger } from '@/components/Calendar/contexts/CalendarYearPickerTrigger.context';
import styles from '@/components/Calendar/styles/styles.module.css';

export interface CalendarYearPickerTriggerIndicatorProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  'children'
> {
  children?:
    | ReactNode
    | ((values: CalendarYearPickerTriggerContextProps) => ReactNode);
}

export function CalendarYearPickerTriggerIndicator({
  children,
  className,
  ...rest
}: CalendarYearPickerTriggerIndicatorProps) {
  const values = useCalendarYearPickerTrigger();

  return (
    <span
      {...rest}
      aria-hidden='true'
      className={classNames(
        'mosuk-calendar-year-picker-indicator',
        styles.yearIndicator,
        className,
      )}
    >
      {typeof children === 'function'
        ? children(values)
        : children || <ChevronRight className={styles.yearIndicatorIcon} />}
    </span>
  );
}
