'use client';

import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';

import type { TableContentFootColumnProps } from '@/components/table/.partials/components/content-foot-column/component.interface';
import styles from '@/components/table/.partials/styles/styles.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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