'use client';

import React from 'react';
import { TableLoadMoreItem as TableLoadMoreItemPrimitive } from 'react-aria-components/Table';

import type { TableBodyLoadMoreProps } from '@/components/Table/components/body-load-more/component.interface';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/util';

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
