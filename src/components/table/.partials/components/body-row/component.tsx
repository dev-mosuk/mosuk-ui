'use client';

import React from 'react';
import { Row as RowPrimitive } from 'react-aria-components/Table';

import type { TableBodyRowProps } from '@/components/table/.partials/components/body-row/component.interface';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

export function TableBodyRow<T extends object>({
  className,
  ...rest
}: TableBodyRowProps<T>) {
  return (
    <RowPrimitive
      {...rest}
      className={tableClassName(className, 'mosuk-table-body-row', styles.row)}
    />
  );
}
