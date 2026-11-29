'use client';

import React from 'react';
import { TableLoadMoreItem as TableLoadMoreItemPrimitive } from 'react-aria-components/Table';

import type { TableBodyLoadMoreProps } from '@/components/table/.partials/components/body-load-more/component.interface';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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
