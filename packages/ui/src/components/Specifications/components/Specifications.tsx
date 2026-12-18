import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { HTMLAttributes } from 'react';

export type SpecificationsProps = HTMLAttributes<HTMLDivElement>;

export function Specifications({ className, ...rest }: SpecificationsProps) {
  return (
    <div
      {...rest}
      className={classNames(
        'mosuk-specifications',
        'group/specifications',
        styles.specifications,
        className,
      )}
    />
  );
}

