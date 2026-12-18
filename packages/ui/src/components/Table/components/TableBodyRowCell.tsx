'use client';
import type { TableStickyEdge } from '@/components/Table/enums/Table.enums';
import type { CellProps as RacCellProps } from 'react-aria-components/Table';
import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';
import { TABLE_BODY_ROW_CELL_DEFAULT_IS_ARROW_NAVIGATION } from '@/components/Table/constants/Table.constant';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

type TableBodyRowCellOwnProps = {
  sticky?: TableStickyEdge | `${TableStickyEdge}`;
  isArrowNavigation?: boolean;
};

export type TableBodyRowCellProps = TableBodyRowCellOwnProps &
  Omit<RacCellProps, 'allowsArrowNavigation'>;

export function TableBodyRowCell({
  sticky,
  isArrowNavigation = TABLE_BODY_ROW_CELL_DEFAULT_IS_ARROW_NAVIGATION,
  className,
  ...rest
}: TableBodyRowCellProps) {
  return (
    <CellPrimitive
      {...rest}
      data-sticky={sticky}
      allowsArrowNavigation={isArrowNavigation}
      className={tableClassName(
        className,
        'mosuk-table-body-row-cell',
        styles.cell,
      )}
    />
  );
}
