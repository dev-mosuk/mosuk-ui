'use client';

import classNames from 'classnames';
import React from 'react';
import {
  ResizableTableContainer,
  Table as TablePrimitive,
} from 'react-aria-components/Table';

import type { TableProps } from '@/components/table/.partials/components/component.interface';
import {
  TABLE_DEFAULT_IS_RESIZABLE,
  TABLE_DEFAULT_KEYBOARD_NAVIGATION_BEHAVIOR,
  TABLE_DEFAULT_VARIANT,
} from '@/components/table/.partials/constants/component.constants';
import styles from '@/components/table/.partials/styles/component.module.css';

export function Table({
  ref,
  variant = TABLE_DEFAULT_VARIANT,
  keyboardNavigationBehavior = TABLE_DEFAULT_KEYBOARD_NAVIGATION_BEHAVIOR,
  isResizable = TABLE_DEFAULT_IS_RESIZABLE,
  style,
  className,
  onResizeStart,
  onResize,
  onResizeEnd,
  children,
  ...rest
}: TableProps) {
  const table = (
    <TablePrimitive
      {...rest}
      keyboardNavigationBehavior={keyboardNavigationBehavior}
      className={classNames('mosuk-table-content', styles.content)}
    >
      {children}
    </TablePrimitive>
  );

  const scroll = isResizable ? (
    <ResizableTableContainer
      className={classNames('mosuk-table-scroll', styles.scroll)}
      data-resizable={true}
      onResizeStart={onResizeStart}
      onResize={onResize}
      onResizeEnd={onResizeEnd}
    >
      {table}
    </ResizableTableContainer>
  ) : (
    <div className={classNames('mosuk-table-scroll', styles.scroll)}>
      {table}
    </div>
  );

  return (
    <div
      ref={ref}
      data-variant={variant}
      style={style}
      className={classNames(
        'mosuk-table',
        'group/table',
        styles.table,
        className,
      )}
    >
      {scroll}
    </div>
  );
}
