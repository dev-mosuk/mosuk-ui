/**
 * @vitest-environment jsdom
 */
import { Accordion } from '@/components/Accordion';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Accordion', () => {
  it('рендерит кнопку-триггер с текстом заголовка', () => {
    render(
      <Accordion>
        <Accordion.Item value="item-1">
          <Accordion.Header>Заголовок секции</Accordion.Header>
          <Accordion.Content>Содержимое</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(
      screen.getByRole('button', { name: 'Заголовок секции' }),
    ).toBeTruthy();
  });

  it('пробрасывает variant на панель контента через data-variant', () => {
    render(
      <Accordion defaultValue={['item-1']}>
        <Accordion.Item value="item-1">
          <Accordion.Header>Заголовок</Accordion.Header>
          <Accordion.Content variant="secondary">Текст панели</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(screen.getByText('Текст панели').getAttribute('data-variant')).toBe(
      'secondary',
    );
  });

  it('по клику показывает содержимое панели', async () => {
    const user = userEvent.setup();

    render(
      <Accordion>
        <Accordion.Item value="item-1">
          <Accordion.Header>Открыть</Accordion.Header>
          <Accordion.Content>Скрытый текст</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(screen.queryByText('Скрытый текст')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Открыть' }));

    expect(screen.getByText('Скрытый текст')).toBeTruthy();
  });

  it('не открывает панель при isDisabled на элементе', async () => {
    const user = userEvent.setup();

    render(
      <Accordion>
        <Accordion.Item value="item-1" isDisabled>
          <Accordion.Header>Заблокировано</Accordion.Header>
          <Accordion.Content>Контент</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    await user.click(screen.getByRole('button', { name: 'Заблокировано' }));

    expect(screen.queryByText('Контент')).toBeNull();
  });
});