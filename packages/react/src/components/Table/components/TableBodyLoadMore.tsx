'use client';
import type { TableLoadMoreItemProps as RacTableLoadMoreItemProps } from 'react-aria-components/Table';
import React from 'react';
import { TableLoadMoreItem as TableLoadMoreItemPrimitive } from 'react-aria-components/Table';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableBodyLoadMoreProps = RacTableLoadMoreItemProps;

export function TableBodyLoadMore({
  className,
  ...rest
}: TableBodyLoadMoreProps) {
  return (
    <TableLoadMoreItemPrimitive
      {...rest}
      className={tableClassName(
        className,
        'mosuk-table-body-load-more',
        styles.loadMore,
      )}
    />
  );
}
