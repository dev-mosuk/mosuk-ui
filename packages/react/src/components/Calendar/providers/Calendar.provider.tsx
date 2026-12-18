'use client';
import type { ReactNode } from 'react';
import React, { useMemo } from 'react';
import {
  CalendarDayViewContext,
  type CalendarDayViewContextProps,
} from '@/components/Calendar/contexts/CalendarDayView.context';
import {
  CalendarYearPickerContext,
  type CalendarYearPickerContextProps,
} from '@/components/Calendar/contexts/CalendarYearPicker.context';

export interface CalendarYearPickerProviderProps extends CalendarYearPickerContextProps {
  children?: ReactNode;
}

export interface CalendarDayViewProviderProps {
  children?: ReactNode;
  dayViewBase?: Pick<CalendarDayViewContextProps, 'days' | 'firstDayOfWeek'>;
  timeZone: string;
  visibleRange: CalendarDayViewContextProps['visibleRange'];
  weekdayStyle?: CalendarDayViewContextProps['weekdayStyle'];
}

export function CalendarYearPickerProvider({
  children,
  isYearPickerOpen,
  setIsYearPickerOpen,
  calendarRef,
}: CalendarYearPickerProviderProps) {
  const value = useMemo(
    () => ({
      isYearPickerOpen,
      setIsYearPickerOpen,
      calendarRef,
    }),
    [isYearPickerOpen, setIsYearPickerOpen, calendarRef],
  );

  return (
    <CalendarYearPickerContext.Provider value={value}>
      {children}
    </CalendarYearPickerContext.Provider>
  );
}

export function CalendarDayViewProvider({
  children,
  dayViewBase,
  timeZone,
  visibleRange,
  weekdayStyle,
}: CalendarDayViewProviderProps) {
  const { end, start } = visibleRange;
  const value = useMemo(() => {
    if (!dayViewBase) {
      return null;
    }

    return {
      ...dayViewBase,
      timeZone,
      visibleRange: { end, start },
      weekdayStyle,
    };
  }, [dayViewBase, timeZone, end, start, weekdayStyle]);

  return (
    <CalendarDayViewContext.Provider value={value}>
      {children}
    </CalendarDayViewContext.Provider>
  );
}
