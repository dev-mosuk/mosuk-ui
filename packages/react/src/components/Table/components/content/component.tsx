'use client';

import React from 'react';
import { Table as TablePrimitive } from 'react-aria-components/Table';

import type { TableContentProps } from '@/components/Table/components/content/component.interface';
import { TABLE_CONTENT_DEFAULT_KEYBOARD_NAVIGATION_BEHAVIOR } from '@/components/Table/constants/component.constants';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/util';

export function TableContent({
  keyboardNavigationBehavior = TABLE_CONTENT_DEFAULT_KEYBOARD_NAVIGATION_BEHAVIOR,
  className,
  ...rest
}: TableContentProps) {
  return (
    <TablePrimitive
      {...rest}
      keyboardNavigationBehavior={keyboardNavigationBehavior}
      className={tableClassName(
        className,
        'mosuk-table-content',
        styles.content,
      )}
    />
  );
}
