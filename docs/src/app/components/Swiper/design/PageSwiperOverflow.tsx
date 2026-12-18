'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSwiperSlidesConstants } from '@/app/components/Swiper/constants/PageSwiperSlides.constant';
import classNames from 'classnames';
import { Swiper } from '@mosuk/ui/components/Swiper';

export default function PageSwiperOverflow() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='overflow' className='scroll-mt-14'>
        Overflow
      </Typography>

      <Demo>
        <PageSwiperOverflowPreview />
        <PageSwiperOverflowCode />
      </Demo>
    </Section>
  );
}

function PageSwiperOverflowPreview() {
  // 0. Данные
  const slides = PageSwiperSlidesConstants;

  // 1. Рендер
  return (
    <Demo.Preview className={classNames('w-full', 'px-8')}>
      <Swiper
        overflow='visible'
        slidesPerView={1.2}
        spaceBetween={8}
        className={classNames('w-full')}
      >
        {slides.map((slide, index) => (
          <Swiper.Slide key={index}>
            <div
              className={classNames(
                'flex items-center justify-center',
                'h-40',
                'rounded-xl',
                'text-2xl font-semibold text-zinc-700',
                slide.tone,
              )}
            >
              {slide.label}
            </div>
          </Swiper.Slide>
        ))}
      </Swiper>
    </Demo.Preview>
  );
}

function PageSwiperOverflowCode() {
  // 0. Данные
  const code = `
export function Example() {
  return (
    <Swiper overflow='visible' isResetInactive resetInactiveTimeout={200}>
      <Swiper.Slide>1</Swiper.Slide>
      <Swiper.Slide>2</Swiper.Slide>
    </Swiper>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
