'use client';
import type { ColumnResizerProps as RacColumnResizerProps } from 'react-aria-components/Table';
import React from 'react';
import { ColumnResizer as ColumnResizerPrimitive } from 'react-aria-components/Table';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableHeaderColumnResizerProps = RacColumnResizerProps;

export function TableHeaderColumnResizer({
  className,
  ...rest
}: TableHeaderColumnResizerProps) {
  return (
    <ColumnResizerPrimitive
      {...rest}
      className={tableClassName(
        className,
        'mosuk-table-header-column-resizer',
        styles.resizer,
      )}
    />
  );
}
