'use client';

import { Demo } from '@/shared/app/components/Demo';
import { Section } from '@mosuk/ui/components/Section';
import { Typography } from '@mosuk/ui/components/Typography';
import { PageSwiperSlidesConstants } from '@/app/components/Swiper/constants/PageSwiperSlides.constant';
import classNames from 'classnames';
import { Swiper } from '@mosuk/ui/components/Swiper';
import { Button } from '@mosuk/ui/components/Button';

export default function PageSwiperControls() {
  // 0. Рендер
  return (
    <Section>
      <Typography type='h4' id='controls' className='scroll-mt-14'>Controls</Typography>

      <Demo>
        <PageSwiperControlsPreview />
        <PageSwiperControlsCode />
      </Demo>
    </Section>
  );
}

function PageSwiperControlsPreview() {
  // 0. Данные
  const slides = PageSwiperSlidesConstants;

  // 1. Рендер
  return (
    <Demo.Preview
      className={classNames('flex items-center justify-center', 'p-6')}
    >
      <Swiper
        spaceBetween={8}
        className={classNames('w-full max-w-100', 'overflow-hidden')}
      >
        {slides.map((slide, index) => (
          <Swiper.Slide key={index}>
            <div
              className={classNames(
                'flex items-center justify-center',
                'w-full',
                'min-h-48',
                'rounded-xl',
                'text-3xl font-semibold text-zinc-700',
                slide.tone,
              )}
            >
              {`Slide ${slide.label}`}
            </div>
          </Swiper.Slide>
        ))}

        <Swiper.Navigation />

        <Swiper.Prev />
        <Swiper.Next />
      </Swiper>
    </Demo.Preview>
  );
}

function PageSwiperControlsCode() {
  // 0. Данные
  const code = `
const slides = [
  { label: '1', tone: 'bg-zinc-200' },
  { label: '2', tone: 'bg-zinc-300' },
  { label: '3', tone: 'bg-zinc-400' },
] as const;

export default function Example() {
  return (
    <Swiper spaceBetween={8} className={classNames('w-full max-w-100')}>
      {slides.map((slide, index) => (
        <Swiper.Slide key={index}>
          <div
            className={classNames(
              'flex items-center justify-center',
              'min-h-48',
              slide.tone,
            )}
          >
            {\`Slide \${slide.label}\`}
          </div>
        </Swiper.Slide>
      ))}

      <Swiper.Navigation />
      <Swiper.Prev as={Button} format='icon' variant='primary' size={8} />
      <Swiper.Next as={Button} format='icon' variant='primary' size={8} />
    </Swiper>
  );
}`;

  // 1. Рендер
  return <Demo.Code language='tsx' code={code} />;
}
