import {
  SKELETON_DEFAULT_ANIMATION,
  SKELETON_DEFAULT_VARIANT,
} from '@/components/Skeleton/constants/Skeleton.constant';
import type {
  SkeletonAnimation,
  SkeletonVariant,
} from '@/components/Skeleton/enums/Skeleton.enums';
import styles from '@/components/Skeleton/styles/styles.module.css';
import type { PropsOf } from '@/types/props-of';
import classNames from 'classnames';
import React, { type ElementType, type ReactNode, type Ref } from 'react';

type SkeletonOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  animation?: SkeletonAnimation | `${SkeletonAnimation}`;
  variant?: SkeletonVariant | `${SkeletonVariant}`;
  className?: string;
  children?: ReactNode;
};

export type SkeletonProps<C = 'div'> = SkeletonOwnProps<C> &
  Omit<PropsOf<C>, keyof SkeletonOwnProps<C> | 'color'>;

export function Skeleton<C = 'div'>({
  as,
  animation = SKELETON_DEFAULT_ANIMATION,
  variant = SKELETON_DEFAULT_VARIANT,
  ...rest
}: SkeletonProps<C>) {
  const Component = (as || 'div') as ElementType;

  return (
    <Component
      {...rest}
      data-animation={animation}
      data-variant={variant}
      className={classNames('mosuk-skeleton', styles.skeleton, rest?.className)}
    >
      {rest?.children}
    </Component>
  );
}