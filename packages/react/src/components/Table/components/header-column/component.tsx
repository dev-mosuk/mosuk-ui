'use client';

import React from 'react';
import { Column as ColumnPrimitive } from 'react-aria-components/Table';

import type { TableHeaderColumnProps } from '@/components/Table/components/header-column/component.interface';
import {
  TABLE_HEADER_COLUMN_DEFAULT_IS_ARROW_NAVIGATION,
  TABLE_HEADER_COLUMN_DEFAULT_IS_SORTABLE,
} from '@/components/Table/constants/component.constants';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/util';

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
