import { swiperSlideCount } from '@/components/Swiper/utilities/swiperSlide.utility';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';

function createSlide(className?: string) {
  const el = new JSDOM('').window.document.createElement('div');

  if (className) {
    el.classList.add(className);
  }

  return el;
}

describe('swiperSlide.utility', () => {
  it('swiperSlideCount возвращает 0 при отсутствии slides', () => {
    expect(swiperSlideCount({})).toBe(0);
  });

  it('swiperSlideCount возвращает 0 для пустого массива slides', () => {
    expect(swiperSlideCount({ slides: [] })).toBe(0);
  });

  it('swiperSlideCount не учитывает swiper-slide-duplicate', () => {
    const primary = createSlide();
    const duplicate = createSlide('swiper-slide-duplicate');

    expect(swiperSlideCount({ slides: [primary, duplicate] })).toBe(1);
  });

  it('swiperSlideCount считает все обычные слайды', () => {
    expect(
      swiperSlideCount({ slides: [createSlide(), createSlide()] }),
    ).toBe(2);
  });
});