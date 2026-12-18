import { LEGACY_PATH_REDIRECTS } from '@/shared/routing/legacy-path-redirects';
import { describe, expect, it } from 'vitest';

describe('LEGACY_PATH_REDIRECTS', () => {
  it('у каждого redirect source отличается от destination', () => {
    for (const { source, destination } of LEGACY_PATH_REDIRECTS) {
      expect(source).not.toBe(destination);
    }
  });

  it('не содержит дублей source', () => {
    const sources = LEGACY_PATH_REDIRECTS.map(({ source }) => source);
    expect(new Set(sources).size).toBe(sources.length);
  });

  it('destination начинается с /', () => {
    for (const { destination } of LEGACY_PATH_REDIRECTS) {
      expect(destination.startsWith('/')).toBe(true);
    }
  });
});
