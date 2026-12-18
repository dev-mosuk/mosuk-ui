'use client';

import {
  COLOR_SWATCH_DEFAULT_SHAPE,
  COLOR_SWATCH_DEFAULT_SIZE,
} from '@/components/ColorSwatch/constants/ColorSwatch.constant';
import styles from '@/components/ColorSwatch/styles/styles.module.css';
import type { ColorSwatchProps } from '@/components/ColorSwatch/types/ColorSwatch.types';
import classNames from 'classnames';
import type { CSSProperties } from 'react';
import React from 'react';
import { ColorSwatch as RacColorSwatch } from 'react-aria-components/ColorSwatch';

export function ColorSwatch({
  size = COLOR_SWATCH_DEFAULT_SIZE,
  shape = COLOR_SWATCH_DEFAULT_SHAPE,
  className,
  style,
  ...rest
}: ColorSwatchProps) {
  return (
    <RacColorSwatch
      {...rest}
      data-size={size}
      data-shape={shape}
      className={classNames(
        'mosuk-color-swatch',
        'group/color-swatch',
        styles.colorSwatch,
        className,
      )}
      style={(renderProps) => {
        const userStyle =
          typeof style === 'function' ? style(renderProps) : style;

        return {
          '--color-swatch-current': renderProps.color.toString('css'),
          ...userStyle,
        } as CSSProperties;
      }}
    />
  );
}
