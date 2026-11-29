'use client';

import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';

import type { TableFooterColumnProps } from '@/components/table/.partials/components/footer-column/component.interface';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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
