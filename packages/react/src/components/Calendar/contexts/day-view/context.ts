import type { CalendarDayViewContextProps } from '@/components/Calendar/contexts/day-view/context.interface';
import { createContext } from 'react';

export const CalendarDayViewContext =
  createContext<CalendarDayViewContextProps | null>(null);
