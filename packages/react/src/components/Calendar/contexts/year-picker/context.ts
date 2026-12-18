import type { CalendarYearPickerContextProps } from '@/components/Calendar/contexts/year-picker/context.interface';
import { createContext } from 'react';

export const CalendarYearPickerContext =
  createContext<CalendarYearPickerContextProps | null>(null);
