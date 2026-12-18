'use client';
import type { HTMLAttributes, ReactNode } from 'react';
import classNames from 'classnames';
import React from 'react';
import styles from '@/components/Table/styles/styles.module.css';
import { tableClassName } from '@/components/Table/utilities/table.util';

export type TableFooterProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
};

export function TableFooter({
  className,
  children,
  ...rest
}: TableFooterProps) {
  return (
    <div
      {...rest}
      data-slot='table-footer'
      className={tableClassName(
        className,
        'mosuk-table-footer',
        styles.footerBar,
      )}
    >
      {children}
    </div>
  );
}