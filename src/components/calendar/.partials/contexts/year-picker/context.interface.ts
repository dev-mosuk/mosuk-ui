import type { RefObject } from 'react';

export interface CalendarYearPickerContextProps {
  isYearPickerOpen: boolean;
  setIsYearPickerOpen: (isOpen: boolean) => void;
  calendarRef: RefObject<HTMLDivElement | null>;
}
