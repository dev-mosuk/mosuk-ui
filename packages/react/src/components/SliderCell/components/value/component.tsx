import { CellSliderValueProps } from '@/components/SliderCell/components/value/component.interface';
import styles from '@/components/SliderCell/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React from 'react';

export function CellSliderValue({ ...rest }: CellSliderValueProps) {
  return (
    <Slider.Value
      {...rest}
      className={classNames(
        'mosuk-cell-slider-value',
        styles.value,
        rest?.className,
      )}
    />
  );
}
