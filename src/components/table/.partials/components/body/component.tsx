'use client';

import React from 'react';
import { TableBody as TableBodyPrimitive } from 'react-aria-components/Table';

import type { TableBodyProps } from '@/components/table/.partials/components/body/component.interface';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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
