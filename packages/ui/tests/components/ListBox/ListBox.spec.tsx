/**
 * @vitest-environment jsdom
 */
import { ListBox } from '@/components/ListBox';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('ListBox', () => {
  it('рендерит список с опциями', () => {
    render(
      <ListBox>
        <ListBox.Item id="a">Москва</ListBox.Item>
        <ListBox.Item id="b">Казань</ListBox.Item>
      </ListBox>,
    );

    expect(screen.getByRole('listbox')).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Москва' })).toBeTruthy();
  });

  it('отмечает выбранную опцию через aria-selected', () => {
    render(
      <ListBox defaultSelected={['a']}>
        <ListBox.Item id="a">Москва</ListBox.Item>
        <ListBox.Item id="b">Казань</ListBox.Item>
      </ListBox>,
    );

    expect(
      screen.getByRole('option', { name: 'Москва' }).getAttribute('aria-selected'),
    ).toBe('true');
    expect(
      screen.getByRole('option', { name: 'Казань' }).getAttribute('aria-selected'),
    ).toBe('false');
  });

  it('выбирает опцию по клику', async () => {
    const user = userEvent.setup();

    render(
      <ListBox defaultSelected={['a']}>
        <ListBox.Item id="a">Москва</ListBox.Item>
        <ListBox.Item id="b">Казань</ListBox.Item>
      </ListBox>,
    );

    await user.click(screen.getByRole('option', { name: 'Казань' }));

    expect(
      screen.getByRole('option', { name: 'Казань' }).getAttribute('aria-selected'),
    ).toBe('true');
  });
});