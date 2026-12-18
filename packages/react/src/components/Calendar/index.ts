import { CalendarCell } from '@/components/Calendar/components/CalendarCell';
import type { CalendarCellProps } from '@/components/Calendar/components/CalendarCell';
import { Calendar as Component } from '@/components/Calendar/components/Calendar';
import type { CalendarProps } from '@/components/Calendar/components/Calendar';
import { CalendarGridBody } from '@/components/Calendar/components/CalendarGridBody';
import type { CalendarGridBodyProps } from '@/components/Calendar/components/CalendarGridBody';
import { CalendarGridHeader } from '@/components/Calendar/components/CalendarGridHeader';
import type { CalendarGridHeaderProps } from '@/components/Calendar/components/CalendarGridHeader';
import { CalendarGrid } from '@/components/Calendar/components/CalendarGrid';
import type { CalendarGridProps } from '@/components/Calendar/components/CalendarGrid';
import { CalendarHeaderCell } from '@/components/Calendar/components/CalendarHeaderCell';
import type { CalendarHeaderCellProps } from '@/components/Calendar/components/CalendarHeaderCell';
import { CalendarHeader } from '@/components/Calendar/components/CalendarHeader';
import type { CalendarHeaderProps } from '@/components/Calendar/components/CalendarHeader';
import { CalendarHeading } from '@/components/Calendar/components/CalendarHeading';
import type { CalendarHeadingProps } from '@/components/Calendar/components/CalendarHeading';
import { CalendarCellIndicator } from '@/components/Calendar/components/CalendarCellIndicator';
import type { CalendarCellIndicatorProps } from '@/components/Calendar/components/CalendarCellIndicator';
import { CalendarNavButton } from '@/components/Calendar/components/CalendarNavButton';
import type { CalendarNavButtonProps } from '@/components/Calendar/components/CalendarNavButton';
import { CalendarYearPickerCell } from '@/components/Calendar/components/CalendarYearPickerCell';
import type { CalendarYearPickerCellProps } from '@/components/Calendar/components/CalendarYearPickerCell';
import { CalendarYearPickerGridBody } from '@/components/Calendar/components/CalendarYearPickerGridBody';
import type { CalendarYearPickerGridBodyProps } from '@/components/Calendar/components/CalendarYearPickerGridBody';
import { CalendarYearPickerGrid } from '@/components/Calendar/components/CalendarYearPickerGrid';
import type { CalendarYearPickerGridProps } from '@/components/Calendar/components/CalendarYearPickerGrid';
import { CalendarYearPickerTriggerHeading } from '@/components/Calendar/components/CalendarYearPickerTriggerHeading';
import type { CalendarYearPickerTriggerHeadingProps } from '@/components/Calendar/components/CalendarYearPickerTriggerHeading';
import { CalendarYearPickerTriggerIndicator } from '@/components/Calendar/components/CalendarYearPickerTriggerIndicator';
import type { CalendarYearPickerTriggerIndicatorProps } from '@/components/Calendar/components/CalendarYearPickerTriggerIndicator';
import { CalendarYearPickerTrigger } from '@/components/Calendar/components/CalendarYearPickerTrigger';
import type { CalendarYearPickerTriggerProps } from '@/components/Calendar/components/CalendarYearPickerTrigger';
import { CalendarVariant } from '@/components/Calendar/enums/Calendar.enums';
import type { DateValue } from '@internationalized/date';
import type { CalendarSelectionMode } from 'react-aria-components/Calendar';

export const Calendar = Object.assign(Component, {
  Header: CalendarHeader,
  Heading: CalendarHeading,
  NavButton: CalendarNavButton,
  Grid: CalendarGrid,
  GridHeader: CalendarGridHeader,
  GridBody: CalendarGridBody,
  HeaderCell: CalendarHeaderCell,
  Cell: CalendarCell,
  CellIndicator: CalendarCellIndicator,
  YearPickerTrigger: CalendarYearPickerTrigger,
  YearPickerTriggerHeading: CalendarYearPickerTriggerHeading,
  YearPickerTriggerIndicator: CalendarYearPickerTriggerIndicator,
  YearPickerGrid: CalendarYearPickerGrid,
  YearPickerGridBody: CalendarYearPickerGridBody,
  YearPickerCell: CalendarYearPickerCell,
  ENUMS: {
    Variant: CalendarVariant,
  },
});

export namespace Calendar {
  export type Props<
    T extends DateValue = DateValue,
    M extends CalendarSelectionMode = 'single',
  > = CalendarProps<T, M>;

  export namespace Header {
    export type Props = CalendarHeaderProps;
  }

  export namespace Heading {
    export type Props = CalendarHeadingProps;
  }

  export namespace NavButton {
    export type Props = CalendarNavButtonProps;
  }

  export namespace Grid {
    export type Props = CalendarGridProps;
  }

  export namespace GridHeader {
    export type Props = CalendarGridHeaderProps;
  }

  export namespace GridBody {
    export type Props = CalendarGridBodyProps;
  }

  export namespace HeaderCell {
    export type Props = CalendarHeaderCellProps;
  }

  export namespace Cell {
    export type Props = CalendarCellProps;
  }

  export namespace CellIndicator {
    export type Props = CalendarCellIndicatorProps;
  }

  export namespace YearPickerTrigger {
    export type Props = CalendarYearPickerTriggerProps;
  }

  export namespace YearPickerTriggerHeading {
    export type Props = CalendarYearPickerTriggerHeadingProps;
  }

  export namespace YearPickerTriggerIndicator {
    export type Props = CalendarYearPickerTriggerIndicatorProps;
  }

  export namespace YearPickerGrid {
    export type Props = CalendarYearPickerGridProps;
  }

  export namespace YearPickerGridBody {
    export type Props = CalendarYearPickerGridBodyProps;
  }

  export namespace YearPickerCell {
    export type Props = CalendarYearPickerCellProps;
  }
}
