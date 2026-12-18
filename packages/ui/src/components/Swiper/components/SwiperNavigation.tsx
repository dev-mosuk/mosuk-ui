'use client';

import { SWIPER_NAVIGATION_DEFAULT_ORIENTATION } from '@/components/Swiper/constants/Swiper.constant';
import type { SwiperOrientation } from '@/components/Swiper/enums/Swiper.enums';
import styles from '@/components/Swiper/styles/styles.module.css';
import classNames from 'classnames';
import React, { type HTMLAttributes } from 'react';

export type SwiperNavigationProps = {
  orientation?: SwiperOrientation | `${SwiperOrientation}`;
} & HTMLAttributes<HTMLDivElement>;

export function SwiperNavigation({
  orientation = SWIPER_NAVIGATION_DEFAULT_ORIENTATION,
  className,
  children,
  ...rest
}: SwiperNavigationProps) {
  return (
    <div
      {...rest}
      data-orientation={orientation}
      className={classNames(
        'mosuk-swiper-navigation',
        styles.navigation,
        className,
      )}
    >
      {children}
    </div>
  );
}