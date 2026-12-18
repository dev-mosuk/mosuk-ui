import { CellSliderIndicatorProps } from '@/components/SliderCell/components/indicator/component.interface';
import styles from '@/components/SliderCell/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React from 'react';

export function CellSliderIndicator({ ...rest }: CellSliderIndicatorProps) {
  return (
    <Slider.Indicator
      {...rest}
      className={classNames(
        'mosuk-cell-slider-indicator',
        styles.indicator,
        rest?.className,
      )}
    />
  );
}
