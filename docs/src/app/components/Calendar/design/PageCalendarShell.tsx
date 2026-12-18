import type { PageCalendarShellProps } from '@/app/components/Calendar/design/PageCalendarShell.interface';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function PageCalendarShell({
  withYearPicker = false,
  renderCell,
  ...rest
}: PageCalendarShellProps) {
  // 0. Рендер
  return (
    <Calendar aria-label='Дата' variant='outline' {...rest}>
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        {withYearPicker ? (
          <Calendar.YearPickerTrigger>
            <Calendar.YearPickerTriggerHeading />
            <Calendar.YearPickerTriggerIndicator />
          </Calendar.YearPickerTrigger>
        ) : (
          <Calendar.Heading />
        )}
        <Calendar.NavButton slot='next' />
      </Calendar.Header>

      <Calendar.Grid>
        <Calendar.GridHeader>
          {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
        </Calendar.GridHeader>
        <Calendar.GridBody>
          {(date) =>
            renderCell ? renderCell(date) : <Calendar.Cell date={date} />
          }
        </Calendar.GridBody>
      </Calendar.Grid>

      {withYearPicker ? (
        <Calendar.YearPickerGrid>
          <Calendar.YearPickerGridBody>
            {(values) => <Calendar.YearPickerCell year={values.year} />}
          </Calendar.YearPickerGridBody>
        </Calendar.YearPickerGrid>
      ) : null}
    </Calendar>
  );
}
