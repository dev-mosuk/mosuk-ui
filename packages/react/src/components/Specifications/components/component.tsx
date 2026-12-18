import type { SpecificationsProps } from '@/components/Specifications/components/component.interface';
import styles from '@/components/Specifications/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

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
