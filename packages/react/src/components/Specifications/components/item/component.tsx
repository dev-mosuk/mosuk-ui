import type { SpecificationsItemProps } from '@/components/Specifications/components/item/component.interface';
import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function SpecificationsItem({
  className,
  ...rest
}: SpecificationsItemProps) {
  return (
    <dl
      {...rest}
      className={classNames('mosuk-specifications-item', styles.item, className)}
    />
  );
}
