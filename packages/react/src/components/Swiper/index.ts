import { Swiper as Component } from '@/components/Swiper/components/component';
import { SwiperProps as ComponentProps } from '@/components/Swiper/components/component.interface';
import { SwiperHover } from '@/components/Swiper/components/hover/component';
import { SwiperHoverProps } from '@/components/Swiper/components/hover/component.interface';
import { SwiperNavigationDot } from '@/components/Swiper/components/navigation-dot/component';
import { SwiperNavigationDotProps } from '@/components/Swiper/components/navigation-dot/component.interface';
import { SwiperNavigation } from '@/components/Swiper/components/navigation/component';
import { SwiperNavigationProps } from '@/components/Swiper/components/navigation/component.interface';
import { SwiperNext } from '@/components/Swiper/components/next/component';
import { SwiperNextProps } from '@/components/Swiper/components/next/component.interface';
import { SwiperPrev } from '@/components/Swiper/components/prev/component';
import { SwiperPrevProps } from '@/components/Swiper/components/prev/component.interface';
import { SwiperSlide } from '@/components/Swiper/components/slide/component';
import { SwiperSlideProps } from '@/components/Swiper/components/slide/component.interface';
import {
  SwiperOrientation,
  SwiperOverflow,
} from '@/components/Swiper/enums/component.enums';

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
