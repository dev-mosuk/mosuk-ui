'use client';

import styles from '@/components/ColorSwatchPicker/styles/styles.module.css';
import type { ColorSwatchPickerSwatchProps } from '@/components/ColorSwatchPicker/types/ColorSwatchPicker.types';
import classNames from 'classnames';
import React from 'react';
import { ColorSwatch as RacColorSwatch } from 'react-aria-components/ColorSwatch';

export function ColorSwatchPickerSwatch({
  className,
  ...rest
}: ColorSwatchPickerSwatchProps) {
  return (
    <RacColorSwatch
      {...rest}
      className={classNames(styles.swatch, className)}
    />
  );
}
