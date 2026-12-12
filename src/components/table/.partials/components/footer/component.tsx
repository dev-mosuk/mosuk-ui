'use client';

import classNames from 'classnames';
import React from 'react';

import type { TableFooterProps } from '@/components/table/.partials/components/footer/component.interface';
import styles from '@/components/table/.partials/styles/styles.module.css';
import { tableClassName } from '@/components/table/.partials/utilities/util';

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