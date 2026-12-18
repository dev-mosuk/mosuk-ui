'use client';
import type { TableProps as RacTableProps } from 'react-aria-components/Table';
import React from 'react';
import { Table as TablePrimitive } from 'react-aria-components/Table';
import { TABLE_CONTENT_DEFAULT_KEYBOARD_NAVIGATION_BEHAVIOR } from '@/components/Table/constants/Table.constant';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableContentProps = RacTableProps;

export function TableContent({
  keyboardNavigationBehavior = TABLE_CONTENT_DEFAULT_KEYBOARD_NAVIGATION_BEHAVIOR,
  className,
  ...rest
}: TableContentProps) {
  return (
    <TablePrimitive
      {...rest}
      keyboardNavigationBehavior={keyboardNavigationBehavior}
      className={tableClassName(
        className,
        'mosuk-table-content',
        styles.content,
      )}
    />
  );
}
