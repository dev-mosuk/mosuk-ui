import type {
  CalendarSelectionMode,
  CalendarState,
} from 'react-stately/useCalendarState';

import type { CalendarDayViewContextProps } from '@/components/calendar/.partials/contexts/day-view/context.interface';
import type { CalendarYearPickerContextProps } from '@/components/calendar/.partials/contexts/year-picker/context.interface';

export type UseCalendarStateProps = CalendarState<CalendarSelectionMode>;

export type UseCalendarYearPickerStateProps = CalendarYearPickerContextProps;

export type UseCalendarDayViewProps = CalendarDayViewContextProps;

export interface UseYearPickerOpenProps {
  isOpen: boolean | undefined;
  defaultOpen: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}
