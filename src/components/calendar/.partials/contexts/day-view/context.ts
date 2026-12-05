import type { CalendarDayViewContextProps } from '@/components/calendar/.partials/contexts/day-view/context.interface';
import { createContext } from 'react';

export const CalendarDayViewContext =
  createContext<CalendarDayViewContextProps | null>(null);
