'use client';

import classNames from 'classnames';
import React from 'react';

import type { TableProps } from '@/components/table/.partials/components/component.interface';
import { TABLE_DEFAULT_VARIANT } from '@/components/table/.partials/constants/component.constants';
import styles from '@/components/table/.partials/styles/styles.module.css';

export function Table({
  ref,
  variant = TABLE_DEFAULT_VARIANT,
  style,
  className,
  children,
}: TableProps) {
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
      {children}
    </div>
  );
}
