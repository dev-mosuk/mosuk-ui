import { CellSliderLabelProps } from '@/components/SliderCell/components/label/component.interface';
import styles from '@/components/SliderCell/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React from 'react';

export function CellSliderLabel({ ...rest }: CellSliderLabelProps) {
  return (
    <Slider.Label
      {...rest}
      className={classNames(
        'mosuk-cell-slider-label',
        styles.label,
        rest?.className,
      )}
    />
  );
}
