import type { DateValue } from '@internationalized/date';
import type {
  CalendarDayOfWeek,
  CalendarWeekdayStyle,
} from '@/components/calendar/.partials/utilities/util';

export interface CalendarDayViewContextProps {
  days: number;
  firstDayOfWeek?: CalendarDayOfWeek;
  timeZone: string;
  visibleRange: { end: DateValue; start: DateValue };
  weekdayStyle?: CalendarWeekdayStyle;
}
