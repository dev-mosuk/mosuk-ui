import type { DateValue } from '@internationalized/date';
import type {
  CalendarDayOfWeek,
  CalendarWeekdayStyle,
} from '@/components/Calendar/utilities/calendar.util';
import { createContext } from 'react';

export interface CalendarDayViewContextProps {
  days: number;
  firstDayOfWeek?: CalendarDayOfWeek;
  timeZone: string;
  visibleRange: { end: DateValue; start: DateValue };
  weekdayStyle?: CalendarWeekdayStyle;
}

export const CalendarDayViewContext =
  createContext<CalendarDayViewContextProps | null>(null);
