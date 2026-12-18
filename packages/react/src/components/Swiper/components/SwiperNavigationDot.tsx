'use client';

import { SWIPER_NAVIGATION_DOT_DEFAULT_IS_ACTIVE } from '@/components/Swiper/constants/Swiper.constant';
import styles from '@/components/Swiper/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from 'react';

export type SwiperNavigationDotProps<C = 'button'> = {
  as?: C;
  ref?: Ref<any>;
  isActive?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
  type?: string;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'className' | 'style' | 'children' | 'type'
>;

export function SwiperNavigationDot<C = 'button'>({
  as,
  ref,
  isActive = SWIPER_NAVIGATION_DOT_DEFAULT_IS_ACTIVE,
  className,
  children,
  ...rest
}: SwiperNavigationDotProps<C>) {
  const Component = (as ?? 'button') as ElementType;
  const isNativeButton = !as || as === 'button';

  return (
    <Component
      {...rest}
      ref={ref}
      type={isNativeButton ? 'button' : rest.type}
      aria-current={isActive || undefined}
      data-active={isActive || undefined}
      className={classNames(
        'mosuk-swiper-navigation-dot',
        styles.dot,
        className,
      )}
    >
      {children}
    </Component>
  );
}