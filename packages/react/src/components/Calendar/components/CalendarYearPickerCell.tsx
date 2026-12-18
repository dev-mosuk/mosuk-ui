'use client';
import type { ReactNode } from 'react';
import type { ButtonProps } from 'react-aria-components/Button';
import React from 'react';
import { Button } from 'react-aria-components/Button';
import { useCalendarYearPickerGrid } from '@/components/Calendar/contexts/CalendarYearPickerGrid.context';
import styles from '@/components/Calendar/styles/styles.module.css';
import { calendarClassName } from '@/components/Calendar/utilities/calendar.util';

export interface CalendarYearPickerCellRenderProps {
  year: number;
  formattedYear: string;
  isSelected: boolean;
  isCurrentYear: boolean;
  isOpen: boolean;
  selectYear: () => void;
}

export interface CalendarYearPickerCellProps extends Omit<
  ButtonProps,
  'children'
> {
  year: number;
  children?:
    | ReactNode
    | ((values: CalendarYearPickerCellRenderProps) => ReactNode);
}

export function CalendarYearPickerCell({
  children,
  className,
  excludeFromTabOrder,
  onFocus,
  onPress,
  year,
  ...rest
}: CalendarYearPickerCellProps) {
  const {
    activeYear,
    currentYear,
    focusedYear,
    getFormattedYear,
    isYearPickerOpen,
    selectYear,
    setActiveYear,
  } = useCalendarYearPickerGrid();
  const isSelected = year === focusedYear;
  const isActive = year === activeYear;
  const formattedYear = getFormattedYear(year);
  const values = {
    formattedYear,
    isCurrentYear: year === currentYear,
    isOpen: isYearPickerOpen,
    isSelected,
    selectYear: () => selectYear(year),
    year,
  };

  return (
    <Button
      {...rest}
      aria-label={formattedYear}
      aria-selected={isSelected}
      className={calendarClassName(
        className,
        'mosuk-calendar-year-picker-cell',
        styles.yearCell,
      )}
      data-selected={isSelected || undefined}
      data-year={year}
      excludeFromTabOrder={
        excludeFromTabOrder ?? !(isYearPickerOpen && isActive)
      }
      slot={null}
      onFocus={(event) => {
        onFocus?.(event);
        setActiveYear(year);
      }}
      onPress={(event) => {
        onPress?.(event);
        selectYear(year);
      }}
    >
      {typeof children === 'function'
        ? children(values)
        : children || formattedYear}
    </Button>
  );
}
