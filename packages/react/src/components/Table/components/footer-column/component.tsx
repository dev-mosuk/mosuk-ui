'use client';

import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';

import type { TableFooterColumnProps } from '@/components/Table/components/footer-column/component.interface';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/util';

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
