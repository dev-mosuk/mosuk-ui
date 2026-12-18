/**
 * @vitest-environment jsdom
 */
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('Breadcrumbs', () => {
  beforeEach(() => {
    HTMLElement.prototype.hasPointerCapture = vi.fn().mockReturnValue(false);
    HTMLElement.prototype.releasePointerCapture = vi.fn();
    HTMLElement.prototype.setPointerCapture = vi.fn();
  });
  it('рендерит навигацию с подписью по умолчанию', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Button>Главная</Breadcrumbs.Button>
        <Breadcrumbs.Button>Каталог</Breadcrumbs.Button>
      </Breadcrumbs>,
    );

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeTruthy();
    expect(screen.getByText('Главная')).toBeTruthy();
  });

  it('отражает size на data-size корня', () => {
    render(
      <Breadcrumbs size={8}>
        <Breadcrumbs.Button>Раздел</Breadcrumbs.Button>
      </Breadcrumbs>,
    );

    expect(screen.getByRole('navigation').getAttribute('data-size')).toBe('8');
  });

  it('ставит aria-current на последней крошке-кнопке', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Button>Главная</Breadcrumbs.Button>
        <Breadcrumbs.Button>Текущая</Breadcrumbs.Button>
      </Breadcrumbs>,
    );

    expect(screen.getByText('Текущая').getAttribute('aria-current')).toBe(
      'page',
    );
  });

  it('вызывает onClick у крошки', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Breadcrumbs>
        <Breadcrumbs.Button onClick={onClick}>Перейти</Breadcrumbs.Button>
      </Breadcrumbs>,
    );

    await user.click(screen.getByText('Перейти'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});