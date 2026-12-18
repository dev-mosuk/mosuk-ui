/**
 * @vitest-environment jsdom
 */
import { Tooltip } from '@/components/Tooltip';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

describe('Tooltip', () => {
  it('рендерит триггер подсказки', () => {
    render(
      <Tooltip>
        <Tooltip.Open>Наведите</Tooltip.Open>
        <Tooltip.Content>Подсказка</Tooltip.Content>
      </Tooltip>,
    );

    expect(screen.getByRole('button', { name: 'Наведите' })).toBeTruthy();
  });

  it('показывает содержимое при isOpen', async () => {
    render(
      <Tooltip isOpen>
        <Tooltip.Open>Триггер</Tooltip.Open>
        <Tooltip.Content>Подсказка открыта</Tooltip.Content>
      </Tooltip>,
    );

    expect(await screen.findByText('Подсказка открыта')).toBeTruthy();
  });

  it('не открывает подсказку по ховеру при isDisabled', async () => {
    const user = userEvent.setup();

    render(
      <Tooltip isDisabled>
        <Tooltip.Open>Триггер</Tooltip.Open>
        <Tooltip.Content>Скрытая подсказка</Tooltip.Content>
      </Tooltip>,
    );

    await user.hover(screen.getByRole('button', { name: 'Триггер' }));

    expect(screen.queryByText('Скрытая подсказка')).toBeNull();
  });
});