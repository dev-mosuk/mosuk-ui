'use client';
import type { TableHeaderProps as RacTableHeaderProps } from 'react-aria-components/Table';
import React from 'react';
import { TableHeader as TableHeaderPrimitive } from 'react-aria-components/Table';
import { TABLE_HEADER_DEFAULT_IS_STICKY } from '@/components/Table/constants/Table.constant';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

type TableHeaderOwnProps = {
  isSticky?: boolean;
};

export type TableHeaderProps<T extends object = object> = TableHeaderOwnProps &
  RacTableHeaderProps<T>;

export function TableHeader<T extends object>({
  isSticky = TABLE_HEADER_DEFAULT_IS_STICKY,
  className,
  ...rest
}: TableHeaderProps<T>) {
  return (
    <TableHeaderPrimitive
      {...rest}
      data-sticky={isSticky || undefined}
      className={tableClassName(className, 'mosuk-table-header', styles.header)}
    />
  );
}
