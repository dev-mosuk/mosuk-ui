/**
 * @vitest-environment jsdom
 */
import { Card } from '@/components/Card';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Card', () => {
  it('рендерит содержимое', () => {
    render(<Card>Карточка</Card>);

    expect(screen.getByText('Карточка')).toBeTruthy();
  });

  it('отражает variant на data-variant', () => {
    render(<Card variant="secondary">Карточка</Card>);

    expect(screen.getByText('Карточка').getAttribute('data-variant')).toBe(
      'secondary',
    );
  });

  it('не вызывает onClick при isDisabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Card as="button" type="button" isDisabled onClick={onClick}>
        Карточка
      </Card>,
    );

    await user.click(screen.getByRole('button', { name: 'Карточка' }));

    expect(onClick).not.toHaveBeenCalled();
    expect(
      screen.getByRole('button', { name: 'Карточка' }).hasAttribute('disabled'),
    ).toBe(true);
  });
});