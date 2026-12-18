'use client';
import type { ReactNode } from 'react';
import type { TableFooterProps as RacTableFooterProps } from 'react-aria-components/Table';
import React, { useId } from 'react';
import {
  Row as RowPrimitive,
  TableFooter as TableFooterPrimitive,
} from 'react-aria-components/Table';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableContentFootProps = Omit<
  RacTableFooterProps<object>,
  'children'
> & {
  children?: ReactNode;
};

export function TableContentFoot({
  className,
  children,
  ...rest
}: TableContentFootProps) {
  const rowId = useId();

  return (
    <TableFooterPrimitive
      {...rest}
      className={tableClassName(
        className,
        'mosuk-table-content-foot',
        styles.contentFoot,
      )}
    >
      <RowPrimitive className={styles.footerRow} id={rowId}>
        {children}
      </RowPrimitive>
    </TableFooterPrimitive>
  );
}