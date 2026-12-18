/**
 * @vitest-environment jsdom
 */
import { Calendar } from '@/components/Calendar';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

function CalendarExample(
  props: Omit<Calendar.Props, 'children'> = {},
) {
  return (
    <Calendar {...props}>
      <Calendar.Header>
        <Calendar.NavButton slot="previous" />
        <Calendar.Heading />
        <Calendar.NavButton slot="next" />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridBody>
          {(date) => (
            <Calendar.Cell date={date}>
              <Calendar.CellIndicator />
            </Calendar.Cell>
          )}
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
  );
}

describe('Calendar', () => {
  it('рендерит сетку календаря', () => {
    render(<CalendarExample />);

    expect(screen.getByRole('grid')).toBeTruthy();
  });

  it('отражает variant на data-variant', () => {
    render(<CalendarExample variant="outline" />);

    const root = screen.getByRole('grid').closest('[data-variant]');

    expect(root?.getAttribute('data-variant')).toBe('outline');
  });

  it('не вызывает onChange при isDisabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<CalendarExample isDisabled onChange={onChange} />);

    const cells = screen.getAllByRole('gridcell');

    expect(cells.length).toBeGreaterThan(0);

    await user.click(cells[0]!);

    expect(onChange).not.toHaveBeenCalled();
  });
});