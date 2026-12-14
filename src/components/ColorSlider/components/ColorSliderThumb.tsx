'use client';

import styles from '@/components/ColorSlider/styles/styles.module.css';
import type { ColorSliderThumbProps } from '@/components/ColorSlider/types/ColorSlider.types';
import classNames from 'classnames';
import React from 'react';
import { ColorThumb as RacColorThumb } from 'react-aria-components/ColorThumb';

export function ColorSliderThumb({
  children,
  className,
  style,
  ...rest
}: ColorSliderThumbProps) {
  return (
    <RacColorThumb
      {...rest}
      className={classNames(styles.thumb, className)}
      style={({ defaultStyle, isDisabled, ...renderRest }) => ({
        ...defaultStyle,
        backgroundColor: isDisabled ? undefined : defaultStyle.backgroundColor,
        ...(typeof style === 'function'
          ? style({ defaultStyle, isDisabled, ...renderRest })
          : style),
      })}
    >
      {children}
    </RacColorThumb>
  );
}
