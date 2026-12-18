import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type SpecificationsItemTermProps = HTMLAttributes<HTMLElement>;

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

