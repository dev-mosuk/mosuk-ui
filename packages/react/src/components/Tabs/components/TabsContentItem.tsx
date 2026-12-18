'use client';
import { useTabs } from '@/components/Tabs/hooks/useTabs.hook';
import styles from '@/components/Tabs/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import { SwiperSlide as BaseSwiperSlide } from 'swiper/react';
import type { ReactNode } from 'react';
import type { SwiperSlideProps } from 'swiper/react';

export type TabsContentItemProps = Omit<SwiperSlideProps, 'children'> & {
  value: any;
  children?: ReactNode;
};

export function TabsContentItem({
  value,
  className,
  children,
  ...rest
}: TabsContentItemProps) {
  const { value: activeValue } = useTabs();
  const isActive = Object.is(activeValue, value);

  return (
    <BaseSwiperSlide
      {...rest}
      data-value={value}
      data-active={isActive ? '' : undefined}
      role="tabpanel"
      aria-hidden={!isActive}
      className={classNames(
        'mosuk-tabs-content-item',
        styles.contentItem,
        className,
      )}
    >
      {children}
    </BaseSwiperSlide>
  );
}

// Swiper React detects slides via displayName.includes('SwiperSlide')
TabsContentItem.displayName = 'SwiperSlide';
