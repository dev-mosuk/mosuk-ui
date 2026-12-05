import type { ReactNode } from 'react';

import type { CalendarDayViewContextProps } from '@/components/calendar/.partials/contexts/day-view/context.interface';
import type { CalendarYearPickerContextProps } from '@/components/calendar/.partials/contexts/year-picker/context.interface';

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
