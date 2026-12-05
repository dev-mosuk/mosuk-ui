import { ChatShimmerProps } from '@/components/chat/.partials/components/shimmer/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatShimmer({
  className,
  children,
  ...rest
}: ChatShimmerProps) {
  return (
    <span {...rest} className={classNames(styles.shimmer, className)}>
      {children}
    </span>
  );
}
