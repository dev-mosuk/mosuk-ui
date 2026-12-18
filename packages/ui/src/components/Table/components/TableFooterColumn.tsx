'use client';
import type { CellProps as RacCellProps } from 'react-aria-components/Table';
import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableFooterColumnProps = RacCellProps;

export function TableFooterColumn({
  className,
  ...rest
}: TableFooterColumnProps) {
  return (
    <CellPrimitive
      {...rest}
      className={tableClassName(
        className,
        'mosuk-table-footer-column',
        styles.footerColumn,
      )}
    />
  );
}
