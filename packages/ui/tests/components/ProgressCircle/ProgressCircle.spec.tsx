/**
 * @vitest-environment jsdom
 */
import { ProgressCircle } from '@/components/ProgressCircle';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('ProgressCircle', () => {
  it('рендерит круговой индикатор', () => {
    render(
      <ProgressCircle value={50} aria-label="Прогресс">
        <ProgressCircle.Indicator />
      </ProgressCircle>,
    );

    expect(screen.getByRole('progressbar', { name: 'Прогресс' })).toBeTruthy();
  });

  it('отражает value в aria-valuenow', () => {
    render(
      <ProgressCircle value={30} aria-label="Выполнено">
        <ProgressCircle.Indicator />
      </ProgressCircle>,
    );

    expect(
      screen.getByRole('progressbar', { name: 'Выполнено' }).getAttribute('aria-valuenow'),
    ).toBe('30');
  });

  it('снимает aria-valuenow в режиме isLoading', () => {
    render(
      <ProgressCircle value={30} isLoading aria-label="Загрузка">
        <ProgressCircle.Indicator />
      </ProgressCircle>,
    );

    expect(
      screen.getByRole('progressbar', { name: 'Загрузка' }).hasAttribute('aria-valuenow'),
    ).toBe(false);
  });
});