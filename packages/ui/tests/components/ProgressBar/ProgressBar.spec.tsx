/**
 * @vitest-environment jsdom
 */
import { ProgressBar } from '@/components/ProgressBar';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('ProgressBar', () => {
  it('рендерит индикатор прогресса', () => {
    render(
      <ProgressBar value={40} aria-label="Загрузка">
        <ProgressBar.Indicator />
      </ProgressBar>,
    );

    expect(screen.getByRole('progressbar', { name: 'Загрузка' })).toBeTruthy();
  });

  it('отражает value в aria-valuenow', () => {
    render(
      <ProgressBar value={65} aria-label="Прогресс">
        <ProgressBar.Indicator />
      </ProgressBar>,
    );

    expect(
      screen.getByRole('progressbar', { name: 'Прогресс' }).getAttribute('aria-valuenow'),
    ).toBe('65');
  });

  it('снимает aria-valuenow в режиме isLoading', () => {
    render(
      <ProgressBar value={65} isLoading aria-label="Ожидание">
        <ProgressBar.Indicator />
      </ProgressBar>,
    );

    expect(
      screen.getByRole('progressbar', { name: 'Ожидание' }).hasAttribute('aria-valuenow'),
    ).toBe(false);
  });
});