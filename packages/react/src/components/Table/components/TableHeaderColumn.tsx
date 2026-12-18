'use client';
import type { TableStickyEdge } from '@/components/Table/enums/Table.enums';
import type { ColumnProps as RacColumnProps } from 'react-aria-components/Table';
import React from 'react';
import { Column as ColumnPrimitive } from 'react-aria-components/Table';
import {
  TABLE_HEADER_COLUMN_DEFAULT_IS_ARROW_NAVIGATION,
  TABLE_HEADER_COLUMN_DEFAULT_IS_SORTABLE,
} from '@/components/Table/constants/Table.constant';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

type TableHeaderColumnOwnProps = {
  sticky?: TableStickyEdge | `${TableStickyEdge}`;
  isSortable?: boolean;
  isArrowNavigation?: boolean;
};

export type TableHeaderColumnProps = TableHeaderColumnOwnProps &
  Omit<RacColumnProps, 'allowsSorting' | 'allowsArrowNavigation'>;

export function TableHeaderColumn({
  sticky,
  isSortable = TABLE_HEADER_COLUMN_DEFAULT_IS_SORTABLE,
  isArrowNavigation = TABLE_HEADER_COLUMN_DEFAULT_IS_ARROW_NAVIGATION,
  className,
  ...rest
}: TableHeaderColumnProps) {
  return (
    <ColumnPrimitive
      {...rest}
      data-sticky={sticky}
      allowsSorting={isSortable}
      allowsArrowNavigation={isArrowNavigation}
      className={tableClassName(
        className,
        'mosuk-table-header-column',
        styles.column,
      )}
    />
  );
}
