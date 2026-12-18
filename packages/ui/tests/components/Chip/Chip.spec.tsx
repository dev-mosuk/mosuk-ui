/**
 * @vitest-environment jsdom
 */
import { Chip } from '@/components/Chip';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Chip', () => {
  it('рендерит текст чипа', () => {
    render(<Chip>Фильтр</Chip>);

    expect(screen.getByText('Фильтр')).toBeTruthy();
  });

  it('отражает color на data-color', () => {
    render(
      <Chip color="success" variant="secondary">
        Успех
      </Chip>,
    );

    expect(screen.getByText('Успех').getAttribute('data-color')).toBe('success');
  });

  it('не вызывает onClick при isLoading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Chip as="button" isLoading onClick={onClick}>
        Фильтр
      </Chip>,
    );

    await user.click(screen.getByRole('button', { name: 'Фильтр' }));

    expect(onClick).not.toHaveBeenCalled();
    expect(
      screen.getByRole('button', { name: 'Фильтр' }).getAttribute('data-loading'),
    ).toBe('true');
  });
});