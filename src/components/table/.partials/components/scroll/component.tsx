'use client';

import classNames from 'classnames';
import React from 'react';
import { ResizableTableContainer } from 'react-aria-components/Table';

import type { TableScrollProps } from '@/components/table/.partials/components/scroll/component.interface';
import { TABLE_SCROLL_DEFAULT_IS_RESIZABLE } from '@/components/table/.partials/constants/component.constants';
import styles from '@/components/table/.partials/styles/styles.module.css';

export function TableScroll({
  ref,
  isResizable = TABLE_SCROLL_DEFAULT_IS_RESIZABLE,
  style,
  className,
  onResizeStart,
  onResize,
  onResizeEnd,
  children,
}: TableScrollProps) {
  if (isResizable) {
    return (
      <ResizableTableContainer
        ref={ref}
        style={style}
        className={classNames('mosuk-table-scroll', styles.scroll, className)}
        data-resizable={true}
        onResizeStart={onResizeStart}
        onResize={onResize}
        onResizeEnd={onResizeEnd}
      >
        {children}
      </ResizableTableContainer>
    );
  }

  return (
    <div
      ref={ref}
      style={style}
      className={classNames('mosuk-table-scroll', styles.scroll, className)}
    >
      {children}
    </div>
  );
}
