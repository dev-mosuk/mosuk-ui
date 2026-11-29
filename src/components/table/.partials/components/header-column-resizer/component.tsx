'use client';

import React from 'react';
import { ColumnResizer as ColumnResizerPrimitive } from 'react-aria-components/Table';

import type { TableHeaderColumnResizerProps } from '@/components/table/.partials/components/header-column-resizer/component.interface';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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
