import {
  HERO_SHEET_SCROLL_KEYS,
  isEditableTarget,
  scrollBehavior,
  useLatest,
} from '@/blocks/HeroSheet/utilities/heroSheetScroll.utility';
import { JSDOM } from 'jsdom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

beforeEach(() => {
  const dom = new JSDOM('');
  dom.window.matchMedia = vi.fn(() => ({ matches: false })) as typeof dom.window.matchMedia;
  vi.stubGlobal('window', dom.window);
  vi.stubGlobal('HTMLElement', dom.window.HTMLElement);
});

describe('heroSheetScroll.utility', () => {
  it('useLatest — экспортируется как функция', () => {
    expect(typeof useLatest).toBe('function');
  });

  it('HERO_SHEET_SCROLL_KEYS содержит клавиши прокрутки и не содержит Tab', () => {
    expect(HERO_SHEET_SCROLL_KEYS.has('ArrowDown')).toBe(true);
    expect(HERO_SHEET_SCROLL_KEYS.has('Tab')).toBe(false);
  });

  it('scrollBehavior возвращает smooth, если нет prefers-reduced-motion', () => {
    vi.mocked(window.matchMedia).mockReturnValue({ matches: false } as MediaQueryList);

    expect(scrollBehavior()).toBe('smooth');
  });

  it('scrollBehavior возвращает instant при prefers-reduced-motion: reduce', () => {
    vi.mocked(window.matchMedia).mockReturnValue({ matches: true } as MediaQueryList);

    expect(scrollBehavior()).toBe('instant');
  });

  it('isEditableTarget возвращает false для null', () => {
    expect(isEditableTarget(null)).toBe(false);
  });

  it('isEditableTarget возвращает true для input в DOM', () => {
    const input = window.document.createElement('input');

    expect(isEditableTarget(input)).toBe(true);
  });

  it('isEditableTarget возвращает false для обычного объекта', () => {
    expect(isEditableTarget({ tagName: 'INPUT' } as EventTarget)).toBe(false);
  });
});