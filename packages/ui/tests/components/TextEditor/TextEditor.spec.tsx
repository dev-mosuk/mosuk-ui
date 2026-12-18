/**
 * @vitest-environment jsdom
 */
import { TextEditor } from '@/components/TextEditor';
import { render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@tiptap/react', () => ({
  useEditor: vi.fn(() => ({
    setEditable: vi.fn(),
    setOptions: vi.fn(),
    getJSON: vi.fn(() => ({})),
    storage: {},
    extensionManager: { extensions: [] },
  })),
  EditorContent: () => null,
}));

describe('TextEditor', () => {
  it('монтируется', () => {
    const { container } = render(<TextEditor>панель</TextEditor>);

    expect(container.textContent).toContain('панель');
  });

  it('отражает variant на data-атрибуте', () => {
    const { container } = render(
      <TextEditor variant="secondary">панель</TextEditor>,
    );
    const root = container.firstElementChild;

    expect(root?.getAttribute('data-variant')).toBe('secondary');
  });
});