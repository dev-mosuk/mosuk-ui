'use client';

import React from 'react';
import { TableHeader as TableHeaderPrimitive } from 'react-aria-components/Table';

import type { TableHeaderProps } from '@/components/table/.partials/components/header/component.interface';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

export function TableHeader<T extends object>({
  className,
  ...rest
}: TableHeaderProps<T>) {
  return (
    <TableHeaderPrimitive
      {...rest}
      className={tableClassName(className, 'mosuk-table-header', styles.header)}
    />
  );
}
