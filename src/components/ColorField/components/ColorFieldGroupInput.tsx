'use client';

import styles from '@/components/ColorField/styles/styles.module.css';
import type { ColorFieldGroupInputProps } from '@/components/ColorField/types/ColorField.types';
import classNames from 'classnames';
import React from 'react';
import { Input as RacInput } from 'react-aria-components/Input';

export function ColorFieldGroupInput({
  className,
  ...rest
}: ColorFieldGroupInputProps) {
  return (
    <RacInput {...rest} className={classNames(styles.groupInput, className)} />
  );
}
