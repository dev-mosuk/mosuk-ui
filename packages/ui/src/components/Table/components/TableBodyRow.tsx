'use client';
import type { RowProps as RacRowProps } from 'react-aria-components/Table';
import React from 'react';
import { Row as RowPrimitive } from 'react-aria-components/Table';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableBodyRowProps<T extends object = object> = RacRowProps<T>;

export function TableBodyRow<T extends object>({
  className,
  ...rest
}: TableBodyRowProps<T>) {
  return (
    <RowPrimitive
      {...rest}
      className={tableClassName(className, 'mosuk-table-body-row', styles.row)}
    />
  );
}
