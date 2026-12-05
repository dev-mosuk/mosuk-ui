import type { CalendarYearPickerContextProps } from '@/components/calendar/.partials/contexts/year-picker/context.interface';
import { createContext } from 'react';

export const CalendarYearPickerContext =
  createContext<CalendarYearPickerContextProps | null>(null);
