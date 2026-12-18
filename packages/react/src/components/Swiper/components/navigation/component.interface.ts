import type { SwiperOrientation } from '@/components/Swiper/enums/component.enums';
import type { HTMLAttributes } from 'react';

export type SwiperNavigationProps = {
  orientation?: SwiperOrientation | `${SwiperOrientation}`;
} & HTMLAttributes<HTMLDivElement>;
