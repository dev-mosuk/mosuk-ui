'use client';

import classNames from 'classnames';
import React from 'react';
import {
  SwiperSlide as BaseSwiperSlide,
  type SwiperSlideProps as BaseSwiperSlideProps,
} from 'swiper/react';

export type SwiperSlideProps = BaseSwiperSlideProps;

export function SwiperSlide({
  className,
  children,
  ...rest
}: SwiperSlideProps) {
  return (
    <BaseSwiperSlide
      {...rest}
      className={classNames('mosuk-swiper-slide', className)}
    >
      {children}
    </BaseSwiperSlide>
  );
}

SwiperSlide.displayName = 'SwiperSlide';