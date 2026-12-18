'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSwiperSlidesConstants } from '@/app/components/Swiper/constants/PageSwiperSlides.constant';
import classNames from 'classnames';
import { Swiper } from '@mosuk/ui/components/Swiper';
import { Keyboard, Mousewheel } from 'swiper/modules';

type PageSwiperMainProps = {
  code: string;
};

export default function PageSwiperMain(props: PageSwiperMainProps) {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='main' className='scroll-mt-14'>Swiper</Typography>

      <Demo>
        <PageSwiperMainPreview />
        <PageSwiperMainCode code={props.code} />
      </Demo>
    </Section>
  );
}

function PageSwiperMainPreview() {
  // 0. Данные
  const slides = PageSwiperSlidesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Swiper
        modules={[Mousewheel, Keyboard]}
        spaceBetween={4}
        mousewheel={{
          enabled: true,
          forceToAxis: true,
          sensitivity: 1,
        }}
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        className={classNames(
          'overflow-hidden',
          'aspect-3/4',
          'w-full max-w-sm',
          'rounded-xl',
          'bg-zinc-100',
        )}
      >
        {slides.map((slide, index) => (
          <Swiper.Slide key={index}>
            <div
              className={classNames(
                'flex items-center justify-center',
                'w-full h-full',
                'min-h-80',
                'rounded-xl',
                'text-4xl font-semibold text-zinc-700',
                slide.tone,
              )}
            >
              {slide.label}
            </div>
          </Swiper.Slide>
        ))}
        <Swiper.Hover />
        <Swiper.Navigation />
      </Swiper>
    </Demo.Preview>
  );
}

function PageSwiperMainCode({ code }: { code: string }) {
  // 0. Данные
  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
