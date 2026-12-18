import type { SpecificationsItemValueProps } from '@/components/Specifications/components/item-value/component.interface';
import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
