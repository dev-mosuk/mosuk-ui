'use client';

import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';

import type { TableContentFootColumnProps } from '@/components/Table/components/content-foot-column/component.interface';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/util';

export function TableContentFootColumn({
  className,
  ...rest
}: TableContentFootColumnProps) {
  return (
    <CellPrimitive
      {...rest}
      className={tableClassName(
        className,
        'mosuk-table-content-foot-column',
        styles.footerColumn,
      )}
    />
  );
}