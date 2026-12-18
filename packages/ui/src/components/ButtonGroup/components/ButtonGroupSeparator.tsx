import styles from '@/components/ButtonGroup/styles/styles.module.css';
import classNames from 'classnames';
import type { HTMLAttributes } from 'react';
import React from 'react';

export type ButtonGroupSeparatorProps = {
  className?: string;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'children'>;

export function ButtonGroupSeparator({
  className,
  ...rest
}: ButtonGroupSeparatorProps) {
  return (
    <span
      {...rest}
      aria-hidden='true'
      className={classNames(
        'mosuk-button-group-separator',
        styles.separator,
        className,
      )}
    />
  );
}