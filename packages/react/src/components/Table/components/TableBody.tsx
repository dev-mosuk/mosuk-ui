'use client';
import type { TableBodyProps as RacTableBodyProps } from 'react-aria-components/Table';
import React from 'react';
import { TableBody as TableBodyPrimitive } from 'react-aria-components/Table';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableBodyProps<T extends object = object> = RacTableBodyProps<T>;

export function TableBody<T extends object>({
  className,
  ...rest
}: TableBodyProps<T>) {
  return (
    <TableBodyPrimitive
      {...rest}
      className={tableClassName(className, 'mosuk-table-body', styles.body)}
    />
  );
}
