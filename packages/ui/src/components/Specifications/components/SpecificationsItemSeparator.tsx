import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type SpecificationsItemSeparatorProps = HTMLAttributes<HTMLSpanElement>;

export function SpecificationsItemSeparator({
  className,
  ...rest
}: SpecificationsItemSeparatorProps) {
  return (
    <span
      {...rest}
      aria-hidden
      className={classNames(
        'mosuk-specifications-separator',
        styles.separator,
        className,
      )}
    />
  );
}

