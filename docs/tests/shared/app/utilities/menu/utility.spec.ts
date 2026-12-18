import type {
  MenuConstantItem,
  MenuConstantSection,
} from '@/shared/app/constants/menu/constants.interface';
import {
  findMenuItemByPathname,
  flattenMenuItems,
  getMenuNeighbors,
  isHrefActive,
} from '@/shared/app/utilities/menu/utility';
import { describe, expect, it } from 'vitest';

const sections: MenuConstantSection[] = [
  {
    label: 'Main',
    items: [
      { label: 'Home', href: '/' },
      { label: 'Components', href: '/components' },
      { label: 'Button', href: '/components/Button' },
    ],
  },
  {
    label: 'Blocks',
    items: [{ label: 'Hero', href: '/blocks/HeroSheet' }],
  },
];

describe('isHrefActive', () => {
  it('для / совпадает только с корнем', () => {
    expect(isHrefActive('/', '/')).toBe(true);
    expect(isHrefActive('/', '/components')).toBe(false);
  });

  it('считает активным точный путь и вложенный', () => {
    expect(isHrefActive('/components', '/components')).toBe(true);
    expect(isHrefActive('/components', '/components/Button')).toBe(true);
    expect(isHrefActive('/components', '/components-other')).toBe(false);
  });
});

describe('flattenMenuItems', () => {
  it('склеивает пункты секций по порядку', () => {
    expect(flattenMenuItems(sections).map((item) => item.href)).toEqual([
      '/',
      '/components',
      '/components/Button',
      '/blocks/HeroSheet',
    ]);
  });
});

describe('findMenuItemByPathname', () => {
  it('выбирает самый длинный подходящий href', () => {
    const item = findMenuItemByPathname(sections, '/components/Button');

    expect(item?.href).toBe('/components/Button');
  });

  it('возвращает undefined без совпадения', () => {
    expect(findMenuItemByPathname(sections, '/missing')).toBeUndefined();
  });
});

describe('getMenuNeighbors', () => {
  it('возвращает prev/next вокруг текущего', () => {
    const neighbors = getMenuNeighbors(sections, '/components');

    expect(neighbors.current?.href).toBe('/components');
    expect(neighbors.prev?.href).toBe('/');
    expect(neighbors.next?.href).toBe('/components/Button');
  });

  it('без текущего пункта отдаёт пустой объект', () => {
    expect(getMenuNeighbors(sections, '/missing')).toEqual({});
  });

  it('на первом пункте нет prev', () => {
    const neighbors = getMenuNeighbors(sections, '/');

    expect(neighbors.prev).toBeUndefined();
    expect(neighbors.next?.href).toBe('/components');
  });

  it('на последнем пункте нет next', () => {
    const neighbors = getMenuNeighbors(sections, '/blocks/HeroSheet');

    expect(neighbors.prev?.href).toBe('/components/Button');
    expect(neighbors.next).toBeUndefined();
  });
});

describe('menu fixture typing', () => {
  it('принимает MenuConstantItem без icon', () => {
    const item: MenuConstantItem = { label: 'X', href: '/x' };

    expect(item.href).toBe('/x');
  });
});
