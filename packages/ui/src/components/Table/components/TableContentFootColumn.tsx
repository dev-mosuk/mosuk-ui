'use client';
import type { CellProps as RacCellProps } from 'react-aria-components/Table';
import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableContentFootColumnProps = RacCellProps;

export function TableContentFootColumn({
  className,
  ...rest
}: TableContentFootColumnProps) {
  return (
    <CellPrimitive
      {...rest}
      className={tableClassName(
        className,
        'mosuk-table-content-foot-column',
        styles.footerColumn,
      )}
    />
  );
}