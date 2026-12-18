import type { RefObject } from 'react';
import { createContext } from 'react';

export interface CalendarYearPickerContextProps {
  isYearPickerOpen: boolean;
  setIsYearPickerOpen: (isOpen: boolean) => void;
  calendarRef: RefObject<HTMLDivElement | null>;
}

export const CalendarYearPickerContext =
  createContext<CalendarYearPickerContextProps | null>(null);
