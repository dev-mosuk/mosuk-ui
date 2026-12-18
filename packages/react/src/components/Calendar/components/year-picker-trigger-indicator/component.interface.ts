import type { HTMLAttributes, ReactNode } from 'react';

import type { CalendarYearPickerTriggerContextProps } from '@/components/Calendar/components/year-picker-trigger/context';

export interface CalendarYearPickerTriggerIndicatorProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  'children'
> {
  children?:
    | ReactNode
    | ((values: CalendarYearPickerTriggerContextProps) => ReactNode);
}
