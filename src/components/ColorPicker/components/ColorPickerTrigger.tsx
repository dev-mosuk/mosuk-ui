'use client';

import styles from '@/components/ColorPicker/styles/styles.module.css';
import type { ColorPickerTriggerProps } from '@/components/ColorPicker/types/ColorPicker.types';
import classNames from 'classnames';
import React from 'react';
import { Button as RacButton } from 'react-aria-components/Button';

export function ColorPickerTrigger({
  children,
  className,
  ...rest
}: ColorPickerTriggerProps) {
  return (
    <RacButton {...rest} className={classNames(styles.trigger, className)}>
      {children}
    </RacButton>
  );
}
