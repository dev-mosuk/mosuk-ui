'use client';
import type { HTMLAttributes, ReactNode, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Table/styles/styles.module.css';

type TableBodyLoadMoreContentOwnProps = {
  ref?: Ref<HTMLDivElement>;
  className?: string;
  children?: ReactNode;
};

export type TableBodyLoadMoreContentProps = TableBodyLoadMoreContentOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'children'>;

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
