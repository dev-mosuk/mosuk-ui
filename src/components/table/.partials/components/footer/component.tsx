'use client';

import React, { useId } from 'react';
import {
  Row as RowPrimitive,
  TableFooter as TableFooterPrimitive,
} from 'react-aria-components/Table';

import type { TableFooterProps } from '@/components/table/.partials/components/footer/component.interface';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

export function TableFooter({
  className,
  children,
  ...rest
}: TableFooterProps) {
  const rowId = useId();

  return (
    <TableFooterPrimitive
      {...rest}
      className={tableClassName(className, 'mosuk-table-footer', styles.footer)}
    >
      <RowPrimitive className={styles.footerRow} id={rowId}>
        {children}
      </RowPrimitive>
    </TableFooterPrimitive>
  );
}
