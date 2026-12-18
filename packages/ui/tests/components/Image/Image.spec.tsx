/**
 * @vitest-environment jsdom
 */
import { Image } from '@/components/Image';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('Image', () => {
  it('рендерит изображение с alt', () => {
    render(
      <Image>
        <Image.View src="/test.png" alt="Превью" />
      </Image>,
    );

    expect(screen.getByRole('img', { name: 'Превью' })).toBeTruthy();
  });

  it('прокидывает src на img', () => {
    render(
      <Image>
        <Image.View src="https://example.com/photo.jpg" alt="Фото" />
      </Image>,
    );

    const img = screen.getByRole('img', { name: 'Фото' }) as HTMLImageElement;

    expect(img.src).toContain('https://example.com/photo.jpg');
  });

  it('не вызывает onClick при isDisabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Image as="button" type="button" isDisabled onClick={onClick}>
        <Image.View src="/test.png" alt="Превью" />
      </Image>,
    );

    await user.click(screen.getByRole('button'));

    expect(onClick).not.toHaveBeenCalled();
  });
});