/**
 * @vitest-environment jsdom
 */
import { File } from '@/components/File';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

describe('File', () => {
  it('рендерит карточку файла со слотом иконки', () => {
    const { container } = render(
      <File extension="pdf">
        <File.Icon />
      </File>,
    );

    expect(container.querySelector('[data-variant]')).toBeTruthy();
  });

  it('отражает variant на data-variant', () => {
    const { container } = render(
      <File variant="secondary" extension="pdf">
        <File.Icon />
      </File>,
    );

    const root = container.firstElementChild;

    expect(root?.getAttribute('data-variant')).toBe('secondary');
  });

  it('не вызывает onClick при isDisabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <File
        as="button"
        type="button"
        isDisabled
        extension="pdf"
        onClick={onClick}
      >
        <File.Icon />
      </File>,
    );

    const control = screen.getByRole('button');

    expect(control.hasAttribute('disabled')).toBe(true);

    await user.click(control);

    expect(onClick).not.toHaveBeenCalled();
  });
});