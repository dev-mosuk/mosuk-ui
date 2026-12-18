import type { CalendarDate, DateValue } from '@internationalized/date';
import type { Calendar } from '@mosuk/ui/components/Calendar';
import type { ReactElement } from 'react';

export type PageCalendarShellProps = Omit<
  Calendar.Props<DateValue, 'single' | 'multiple'>,
  'children' | 'aria-label'
> & {
  'aria-label'?: string;
  withYearPicker?: boolean;
  renderCell?: (date: CalendarDate) => ReactElement;
};
