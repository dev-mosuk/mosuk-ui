'use client';

import React from 'react';
import { Cell as CellPrimitive } from 'react-aria-components/Table';

import type { TableBodyRowCellProps } from '@/components/table/.partials/components/body-row-cell/component.interface';
import { TABLE_BODY_ROW_CELL_DEFAULT_IS_ARROW_NAVIGATION } from '@/components/table/.partials/constants/component.constants';
import styles from '@/components/table/.partials/styles/component.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

export function TableBodyRowCell({
  isArrowNavigation = TABLE_BODY_ROW_CELL_DEFAULT_IS_ARROW_NAVIGATION,
  className,
  ...rest
}: TableBodyRowCellProps) {
  return (
    <CellPrimitive
      {...rest}
      allowsArrowNavigation={isArrowNavigation}
      className={tableClassName(
        className,
        'mosuk-table-body-row-cell',
        styles.cell,
      )}
    />
  );
}
