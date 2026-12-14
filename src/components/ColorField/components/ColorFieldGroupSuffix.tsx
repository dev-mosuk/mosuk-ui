'use client';

import styles from '@/components/ColorField/styles/styles.module.css';
import type { ColorFieldGroupSuffixProps } from '@/components/ColorField/types/ColorField.types';
import classNames from 'classnames';
import React from 'react';

export function ColorFieldGroupSuffix({
  children,
  className,
  ...rest
}: ColorFieldGroupSuffixProps) {
  return (
    <div
      {...rest}
      data-slot='color-field-group-suffix'
      className={classNames(styles.groupSuffix, className)}
    >
      {children}
    </div>
  );
}
