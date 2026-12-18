/**
 * @vitest-environment jsdom
 */
import { ListBox } from '@/components/ListBox';
import { MultiSelect } from '@/components/MultiSelect';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

function MultiSelectFixture(
  props: Omit<MultiSelect.Props, 'children'> & {
    onSelectChange?: MultiSelect.Props['onSelectChange'];
  },
) {
  const { onSelectChange, ...rest } = props;

  return (
    <MultiSelect placeholder="Теги" keepMounted onSelectChange={onSelectChange} {...rest}>
      <MultiSelect.Open>
        <MultiSelect.Input />
      </MultiSelect.Open>
      <MultiSelect.Overview>
        <MultiSelect.Overview.Popup>
          <ListBox mode="multiple">
            <ListBox.Item id="a">Alpha</ListBox.Item>
            <ListBox.Item id="b">Beta</ListBox.Item>
          </ListBox>
        </MultiSelect.Overview.Popup>
      </MultiSelect.Overview>
    </MultiSelect>
  );
}

describe('MultiSelect', () => {
  it('рендерит поле с плейсхолдером', () => {
    render(<MultiSelectFixture />);

    expect(screen.getByPlaceholderText('Теги')).toBeTruthy();
  });

  it('не открывает список когда isDisabled', async () => {
    const user = userEvent.setup();

    render(<MultiSelectFixture isDisabled />);

    await user.click(screen.getByPlaceholderText('Теги'));

    expect(screen.queryByRole('option', { name: 'Alpha' })).toBeNull();
  });

  it('открывает список опций по клику в поле', async () => {
    const user = userEvent.setup();

    render(<MultiSelectFixture />);

    await user.click(screen.getByPlaceholderText('Теги'));

    expect(await screen.findByRole('option', { name: 'Alpha' })).toBeTruthy();
  });
});