import { Swiper as Component } from '@/components/Swiper/components/Swiper';
import type { SwiperProps as ComponentProps } from '@/components/Swiper/components/Swiper';
import { SwiperHover } from '@/components/Swiper/components/SwiperHover';
import type { SwiperHoverProps } from '@/components/Swiper/components/SwiperHover';
import { SwiperNavigationDot } from '@/components/Swiper/components/SwiperNavigationDot';
import type { SwiperNavigationDotProps } from '@/components/Swiper/components/SwiperNavigationDot';
import { SwiperNavigation } from '@/components/Swiper/components/SwiperNavigation';
import type { SwiperNavigationProps } from '@/components/Swiper/components/SwiperNavigation';
import { SwiperNext } from '@/components/Swiper/components/SwiperNext';
import type { SwiperNextProps } from '@/components/Swiper/components/SwiperNext';
import { SwiperPrev } from '@/components/Swiper/components/SwiperPrev';
import type { SwiperPrevProps } from '@/components/Swiper/components/SwiperPrev';
import { SwiperSlide } from '@/components/Swiper/components/SwiperSlide';
import type { SwiperSlideProps } from '@/components/Swiper/components/SwiperSlide';
import {
  SwiperOrientation,
  SwiperOverflow,
} from '@/components/Swiper/enums/Swiper.enums';

export { useSwiper, useSwiperSlide } from 'swiper/react';

export const Swiper = Object.assign(Component, {
  ENUMS: {
    Overflow: SwiperOverflow,
    Orientation: SwiperOrientation,
  },
  Slide: SwiperSlide,
  Hover: SwiperHover,
  Navigation: Object.assign(SwiperNavigation, {
    Dot: SwiperNavigationDot,
  }),
  Next: SwiperNext,
  Prev: SwiperPrev,
});

export namespace Swiper {
  export type Props = ComponentProps;

  export namespace Slide {
    export type Props = SwiperSlideProps;
  }

  export namespace Hover {
    export type Props = SwiperHoverProps;
  }

  export namespace Navigation {
    export type Props = SwiperNavigationProps;

    export namespace Dot {
      export type Props<C = 'button'> = SwiperNavigationDotProps<C>;
    }
  }

  export namespace Next {
    export type Props<C = 'button'> = SwiperNextProps<C>;
  }

  export namespace Prev {
    export type Props<C = 'button'> = SwiperPrevProps<C>;
  }
}