/**
 * @vitest-environment jsdom
 */
import { Upload } from '@/components/Upload';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

describe('Upload', () => {
  it('монтируется', () => {
    render(<Upload>выбор файла</Upload>);

    expect(screen.getByText('выбор файла')).toBeTruthy();
    expect(document.querySelector('input[type="file"]')).toBeTruthy();
  });

  it('прокидывает accept на input type=file', () => {
    render(<Upload accept="image/png">файл</Upload>);

    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;

    expect(input.accept).toBe('image/png');
  });

  it('не открывает выбор при isDisabled', () => {
    render(
      <Upload isDisabled accept="image/png">
        файл
      </Upload>,
    );

    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;

    expect(input.disabled).toBe(true);
  });

  it('вызывает onChange с File[]', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const file = new File(['a'], 'a.txt', { type: 'text/plain' });

    render(<Upload onChange={onChange}>файл</Upload>);

    const input = document.querySelector(
      'input[type="file"]',
    ) as HTMLInputElement;

    await user.upload(input, file);

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0][0].name).toBe('a.txt');
  });
});