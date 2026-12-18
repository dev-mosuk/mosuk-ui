import type { SpecificationsItemTermProps } from '@/components/Specifications/components/item-term/component.interface';
import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function SpecificationsItemTerm({
  className,
  ...rest
}: SpecificationsItemTermProps) {
  return (
    <dt
      {...rest}
      className={classNames(
        'mosuk-specifications-term',
        styles.term,
        className,
      )}
    />
  );
}
