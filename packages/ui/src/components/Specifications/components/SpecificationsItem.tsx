import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type SpecificationsItemProps = HTMLAttributes<HTMLDListElement>;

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

