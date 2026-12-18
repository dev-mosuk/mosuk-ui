/**
 * @vitest-environment jsdom
 */
import { Article } from '@/components/Article';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Article', () => {
  it('рендерит семантический article с текстом', () => {
    render(<Article>Карточка товара</Article>);

    expect(screen.getByRole('article', { name: '' })).toBeTruthy();
    expect(screen.getByText('Карточка товара')).toBeTruthy();
  });

  it('отражает orientation на data-orientation', () => {
    render(
      <Article orientation={Article.ENUMS.Orientation.Vertical}>
        Контент
      </Article>,
    );

    expect(screen.getByRole('article').getAttribute('data-orientation')).toBe(
      'vertical',
    );
  });

  it('вызывает onClick по клику', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Article onClick={onClick}>Открыть</Article>);

    await user.click(screen.getByText('Открыть'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('ставит aria-disabled при isDisabled', () => {
    render(<Article isDisabled>Неактивно</Article>);

    expect(screen.getByRole('article').getAttribute('aria-disabled')).toBe(
      'true',
    );
  });
});