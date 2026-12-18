import type { ChatComposerDocument } from '@/components/Chat/components/ChatComposer';
import {
  ZERO_WIDTH_SPACE,
  chatComposerCanSubmit,
  chatComposerDocumentsEqual,
  serializeComposerEditor,
} from '@/components/Chat/utilities/chatComposerDocument.utility';
import { JSDOM } from 'jsdom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  const { window } = new JSDOM('');
  vi.stubGlobal('Node', window.Node);
  vi.stubGlobal('HTMLElement', window.HTMLElement);
});

describe('chatComposerDocument.utility', () => {
  it('ZERO_WIDTH_SPACE — нулевой пробел', () => {
    expect(ZERO_WIDTH_SPACE).toBe('\u200B');
    expect('a\u200Bb'.replaceAll(ZERO_WIDTH_SPACE, '')).toBe('ab');
  });

  it('chatComposerCanSubmit возвращает true при чипе', () => {
    const document: ChatComposerDocument = [{ type: 'chip', id: '1' }];

    expect(chatComposerCanSubmit(document)).toBe(true);
  });

  it('chatComposerCanSubmit возвращает false для пробелов в тексте', () => {
    const document: ChatComposerDocument = [{ type: 'text', text: '   ' }];

    expect(chatComposerCanSubmit(document)).toBe(false);
  });

  it('chatComposerDocumentsEqual сравнивает сегменты текста', () => {
    const a: ChatComposerDocument = [{ type: 'text', text: 'hi' }];
    const b: ChatComposerDocument = [{ type: 'text', text: 'hi' }];

    expect(chatComposerDocumentsEqual(a, b)).toBe(true);
  });

  it('chatComposerDocumentsEqual возвращает false при разной длине', () => {
    const a: ChatComposerDocument = [{ type: 'text', text: 'a' }];

    expect(chatComposerDocumentsEqual(a, [])).toBe(false);
  });

  it('chatComposerDocumentsEqual возвращает false при разных типах сегментов', () => {
    const a: ChatComposerDocument = [{ type: 'text', text: 'a' }];
    const b: ChatComposerDocument = [{ type: 'chip', id: '1' }];

    expect(chatComposerDocumentsEqual(a, b)).toBe(false);
  });

  it('serializeComposerEditor собирает текст и отбрасывает хвостовые пробелы', () => {
    const { document } = new JSDOM('<div>  hello  </div>').window;
    const editor = document.body.firstElementChild as HTMLElement;

    expect(serializeComposerEditor(editor, new Map())).toEqual([
      { type: 'text', text: '  hello  ' },
    ]);
  });

  it('serializeComposerEditor добавляет chip и data из Map', () => {
    const { document } = new JSDOM(
      '<div>текст<span data-chip-id="c1"></span></div>',
    ).window;
    const editor = document.body.firstElementChild as HTMLElement;
    const dataById = new Map<string, unknown>([['c1', { label: 'X' }]]);

    expect(serializeComposerEditor(editor, dataById)).toEqual([
      { type: 'text', text: 'текст' },
      { type: 'chip', id: 'c1', data: { label: 'X' } },
    ]);
  });

  it('serializeComposerEditor удаляет ZERO_WIDTH_SPACE из текста', () => {
    const { document } = new JSDOM(`<div>a${ZERO_WIDTH_SPACE}b</div>`).window;
    const editor = document.body.firstElementChild as HTMLElement;

    expect(serializeComposerEditor(editor, new Map())).toEqual([
      { type: 'text', text: 'ab' },
    ]);
  });
});