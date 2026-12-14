'use client';

import styles from '@/components/ColorField/styles/styles.module.css';
import type { ColorFieldGroupPrefixProps } from '@/components/ColorField/types/ColorField.types';
import classNames from 'classnames';
import React from 'react';

export function ColorFieldGroupPrefix({
  children,
  className,
  ...rest
}: ColorFieldGroupPrefixProps) {
  return (
    <div
      {...rest}
      data-slot='color-field-group-prefix'
      className={classNames(styles.groupPrefix, className)}
    >
      {children}
    </div>
  );
}
