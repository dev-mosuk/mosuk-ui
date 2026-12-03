'use client';

import React from 'react';
import { TableHeader as TableHeaderPrimitive } from 'react-aria-components/Table';

import type { TableHeaderProps } from '@/components/table/.partials/components/header/component.interface';
import { TABLE_HEADER_DEFAULT_IS_STICKY } from '@/components/table/.partials/constants/component.constants';
import styles from '@/components/table/.partials/styles/styles.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

export function TableHeader<T extends object>({
  isSticky = TABLE_HEADER_DEFAULT_IS_STICKY,
  className,
  ...rest
}: TableHeaderProps<T>) {
  return (
    <TableHeaderPrimitive
      {...rest}
      data-sticky={isSticky || undefined}
      className={tableClassName(className, 'mosuk-table-header', styles.header)}
    />
  );
}
