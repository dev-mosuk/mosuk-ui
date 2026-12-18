'use client';

import React from 'react';
import { ColumnResizer as ColumnResizerPrimitive } from 'react-aria-components/Table';

import type { TableHeaderColumnResizerProps } from '@/components/Table/components/header-column-resizer/component.interface';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/util';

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
