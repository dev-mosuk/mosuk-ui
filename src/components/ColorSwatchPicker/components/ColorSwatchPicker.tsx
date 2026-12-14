'use client';

import {
  COLOR_SWATCH_PICKER_DEFAULT_LAYOUT,
  COLOR_SWATCH_PICKER_DEFAULT_SIZE,
  COLOR_SWATCH_PICKER_DEFAULT_VARIANT,
} from '@/components/ColorSwatchPicker/constants/ColorSwatchPicker.constant';
import styles from '@/components/ColorSwatchPicker/styles/styles.module.css';
import type { ColorSwatchPickerProps } from '@/components/ColorSwatchPicker/types/ColorSwatchPicker.types';
import classNames from 'classnames';
import React from 'react';
import { ColorSwatchPicker as RacColorSwatchPicker } from 'react-aria-components/ColorSwatchPicker';

export function ColorSwatchPicker({
  layout = COLOR_SWATCH_PICKER_DEFAULT_LAYOUT,
  size = COLOR_SWATCH_PICKER_DEFAULT_SIZE,
  variant = COLOR_SWATCH_PICKER_DEFAULT_VARIANT,
  className,
  ...rest
}: ColorSwatchPickerProps) {
  return (
    <RacColorSwatchPicker
      {...rest}
      data-layout={layout}
      data-size={size}
      data-variant={variant}
      className={classNames(
        'mosuk-color-swatch-picker',
        'group/color-swatch-picker',
        styles.colorSwatchPicker,
        className,
      )}
    />
  );
}
