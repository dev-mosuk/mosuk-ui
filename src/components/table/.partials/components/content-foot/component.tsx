'use client';

import React, { useId } from 'react';
import {
  Row as RowPrimitive,
  TableFooter as TableFooterPrimitive,
} from 'react-aria-components/Table';

import type { TableContentFootProps } from '@/components/table/.partials/components/content-foot/component.interface';
import styles from '@/components/table/.partials/styles/styles.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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