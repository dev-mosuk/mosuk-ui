import styles from '@/components/Slider/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React from 'react';

export type SliderIndicatorProps = Slider.Indicator.Props;

export function SliderIndicator({ ...rest }: SliderIndicatorProps) {
  return (
    <Slider.Indicator
      {...rest}
      className={classNames(
        'mosuk-slider-indicator',
        styles.indicator,
        rest?.className,
      )}
    />
  );
}
