'use client';

import styles from '@/components/ColorSlider/styles/styles.module.css';
import type { ColorSliderOutputProps } from '@/components/ColorSlider/types/ColorSlider.types';
import classNames from 'classnames';
import React from 'react';
import { SliderOutput as RacSliderOutput } from 'react-aria-components/ColorSlider';

export function ColorSliderOutput({
  children,
  className,
  ...rest
}: ColorSliderOutputProps) {
  return (
    <RacSliderOutput {...rest} className={classNames(styles.output, className)}>
      {children ?? (({ state }) => state.getThumbValueLabel(0))}
    </RacSliderOutput>
  );
}
