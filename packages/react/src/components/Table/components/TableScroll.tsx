'use client';
import type { CSSProperties, ReactNode, Ref } from 'react';
import type { ResizableTableContainerProps } from 'react-aria-components/Table';
import classNames from 'classnames';
import React from 'react';
import { ResizableTableContainer } from 'react-aria-components/Table';
import { TABLE_SCROLL_DEFAULT_IS_RESIZABLE } from '@/components/Table/constants/Table.constant';
import styles from '@/components/Table/styles/styles.module.css';

type TableScrollOwnProps = {
  ref?: Ref<HTMLDivElement>;
  isResizable?: boolean;
  style?: CSSProperties;
  className?: string;
  onResizeStart?: ResizableTableContainerProps['onResizeStart'];
  onResize?: ResizableTableContainerProps['onResize'];
  onResizeEnd?: ResizableTableContainerProps['onResizeEnd'];
  children?: ReactNode;
};

export type TableScrollProps = TableScrollOwnProps;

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
