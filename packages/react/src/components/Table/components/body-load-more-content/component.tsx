'use client';

import classNames from 'classnames';
import React from 'react';

import type { TableBodyLoadMoreContentProps } from '@/components/Table/components/body-load-more-content/component.interface';
import styles from '@/components/Table/styles/styles.module.css';

export function TableBodyLoadMoreContent({
  ref,
  className,
  children,
  ...rest
}: TableBodyLoadMoreContentProps) {
  return (
    <div
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-table-body-load-more-content',
        styles.loadMoreContent,
        className,
      )}
    >
      {children}
    </div>
  );
}
