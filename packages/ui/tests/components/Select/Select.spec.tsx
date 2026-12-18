/**
 * @vitest-environment jsdom
 */
import { ListBox } from '@/components/ListBox';
import { Select } from '@/components/Select';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

function SelectFixture(props: Omit<Select.Props, 'children'>) {
  return (
    <Select placeholder="Город" keepMounted {...props}>
      <Select.Open>
        <Select.Input />
      </Select.Open>
      <Select.Overview>
        <Select.Overview.Popup>
          <ListBox>
            <ListBox.Item id="msk">Москва</ListBox.Item>
            <ListBox.Item id="spb">Санкт-Петербург</ListBox.Item>
          </ListBox>
        </Select.Overview.Popup>
      </Select.Overview>
    </Select>
  );
}

describe('Select', () => {
  it('рендерит поле с плейсхолдером', () => {
    render(<SelectFixture />);

    expect(screen.getByPlaceholderText('Город')).toBeTruthy();
  });

  it('показывает выбранное значение в поле', () => {
    render(<SelectFixture defaultSelected={['msk']} />);

    expect(screen.getByDisplayValue('Москва')).toBeTruthy();
  });

  it('не открывает список когда isDisabled', async () => {
    const user = userEvent.setup();

    render(<SelectFixture isDisabled />);

    await user.click(screen.getByPlaceholderText('Город'));

    expect(screen.queryByRole('option', { name: 'Москва' })).toBeNull();
  });

  it('открывает список опций по клику в поле', async () => {
    const user = userEvent.setup();

    render(<SelectFixture />);

    await user.click(screen.getByPlaceholderText('Город'));

    expect(await screen.findByRole('option', { name: 'Москва' })).toBeTruthy();
  });
});