/**
 * @vitest-environment jsdom
 */
import { Section } from '@/components/Section';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Section', () => {
  it('рендерит секцию с содержимым', () => {
    render(<Section>Заголовок блока</Section>);

    expect(screen.getByText('Заголовок блока')).toBeTruthy();
  });

  it('рендерит landmark section', () => {
    render(<Section aria-label="Основной раздел">Контент</Section>);

    expect(screen.getByRole('region', { name: 'Основной раздел' })).toBeTruthy();
  });

  it('пробрасывает клик на интерактивного потомка', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Section>
        <button type="button" onClick={onClick}>
          Действие
        </button>
      </Section>,
    );

    await user.click(screen.getByRole('button', { name: 'Действие' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});