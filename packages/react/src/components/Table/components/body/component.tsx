'use client';

import React from 'react';
import { TableBody as TableBodyPrimitive } from 'react-aria-components/Table';

import type { TableBodyProps } from '@/components/Table/components/body/component.interface';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/util';

export function TableBody<T extends object>({
  className,
  ...rest
}: TableBodyProps<T>) {
  return (
    <TableBodyPrimitive
      {...rest}
      className={tableClassName(className, 'mosuk-table-body', styles.body)}
    />
  );
}
