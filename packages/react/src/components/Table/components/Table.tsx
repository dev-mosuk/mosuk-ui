'use client';
import type { TableVariant } from '@/components/Table/enums/Table.enums';
import type { CSSProperties, ReactNode, Ref } from 'react';
import classNames from 'classnames';
import React from 'react';
import { TABLE_DEFAULT_VARIANT } from '@/components/Table/constants/Table.constant';
import styles from '@/components/Table/styles/styles.module.css';

type TableOwnProps = {
  ref?: Ref<HTMLDivElement>;
  variant?: TableVariant | `${TableVariant}`;
  'data-virtualized'?: boolean;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type TableProps = TableOwnProps;

export function Table({
  ref,
  variant = TABLE_DEFAULT_VARIANT,
  'data-virtualized': isVirtualized,
  style,
  className,
  children,
}: TableProps) {
  return (
    <div
      ref={ref}
      data-variant={variant}
      data-virtualized={isVirtualized ? '' : undefined}
      style={style}
      className={classNames(
        'mosuk-table',
        'group/table',
        styles.table,
        className,
      )}
    >
      {children}
    </div>
  );
}
