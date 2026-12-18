'use client';
import type { ReactNode } from 'react';
import React, { Fragment } from 'react';
import {
  CalendarYearPickerCell,
  type CalendarYearPickerCellRenderProps,
} from '@/components/Calendar/components/CalendarYearPickerCell';
import { useCalendarYearPickerGrid } from '@/components/Calendar/contexts/CalendarYearPickerGrid.context';

export interface CalendarYearPickerGridBodyProps {
  children?: (values: CalendarYearPickerCellRenderProps) => ReactNode;
}

export function CalendarYearPickerGridBody({
  children,
}: CalendarYearPickerGridBodyProps) {
  const {
    currentYear,
    focusedYear,
    getFormattedYear,
    isYearPickerOpen,
    selectYear,
    years,
  } = useCalendarYearPickerGrid();

  return (
    <>
      {years.map((year) => {
        const isSelected = year === focusedYear;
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
          <Fragment key={year}>
            {typeof children === 'function' ? (
              children(values)
            ) : (
              <CalendarYearPickerCell year={year} />
            )}
          </Fragment>
        );
      })}
    </>
  );
}
