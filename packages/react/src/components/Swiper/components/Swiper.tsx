'use client';

import {
  SWIPER_DEFAULT_IS_RESET_INACTIVE,
  SWIPER_DEFAULT_MODULES,
  SWIPER_DEFAULT_OVERFLOW,
  SWIPER_DEFAULT_RESET_INACTIVE_TIMEOUT,
} from '@/components/Swiper/constants/Swiper.constant';
import type { SwiperOverflow } from '@/components/Swiper/enums/Swiper.enums';
import { useSwiperResetInactive } from '@/components/Swiper/hooks/useSwiperResetInactive.hook';
import styles from '@/components/Swiper/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useState } from 'react';
import type { Swiper as SwiperClass } from 'swiper';
import {
  Swiper as BaseSwiper,
  type SwiperProps as BaseSwiperProps,
} from 'swiper/react';

export type SwiperProps = Omit<BaseSwiperProps, 'onSwiper'> & {
  overflow?: SwiperOverflow | `${SwiperOverflow}`;
  resetInactiveTimeout?: number;
  isResetInactive?: boolean;
  onSwiper?: BaseSwiperProps['onSwiper'];
};

export function Swiper({
  children,
  className,
  modules,
  overflow = SWIPER_DEFAULT_OVERFLOW,
  resetInactiveTimeout = SWIPER_DEFAULT_RESET_INACTIVE_TIMEOUT,
  isResetInactive = SWIPER_DEFAULT_IS_RESET_INACTIVE,
  onSwiper,
  ...rest
}: SwiperProps) {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);

  const handleSwiper = useCallback(
    (instance: SwiperClass) => {
      setSwiper(instance);
      onSwiper?.(instance);
    },
    [onSwiper],
  );

  useSwiperResetInactive({
    swiper,
    isEnabled: isResetInactive,
    timeout: resetInactiveTimeout,
  });

  return (
    <BaseSwiper
      {...rest}
      modules={modules ?? [...SWIPER_DEFAULT_MODULES]}
      onSwiper={handleSwiper}
      data-overflow={overflow}
      className={classNames(
        'mosuk-swiper',
        'group/swiper',
        styles.swiper,
        className,
      )}
    >
      {children}
    </BaseSwiper>
  );
}