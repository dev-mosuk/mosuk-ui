'use client';

import React from 'react';
import { Table as TablePrimitive } from 'react-aria-components/Table';

import type { TableContentProps } from '@/components/table/.partials/components/content/component.interface';
import { TABLE_CONTENT_DEFAULT_KEYBOARD_NAVIGATION_BEHAVIOR } from '@/components/table/.partials/constants/component.constants';
import styles from '@/components/table/.partials/styles/styles.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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
