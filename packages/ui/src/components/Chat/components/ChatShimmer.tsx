import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type ChatShimmerProps = HTMLAttributes<HTMLSpanElement>;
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
