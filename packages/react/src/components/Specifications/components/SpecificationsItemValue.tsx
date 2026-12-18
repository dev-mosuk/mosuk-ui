import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type SpecificationsItemValueProps = HTMLAttributes<HTMLElement>;

export function SpecificationsItemValue({
  className,
  ...rest
}: SpecificationsItemValueProps) {
  return (
    <dd
      {...rest}
      className={classNames(
        'mosuk-specifications-value',
        styles.value,
        className,
      )}
    />
  );
}

