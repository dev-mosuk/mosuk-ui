import styles from '@/components/SliderCell/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React from 'react';

export type CellSliderThumbProps = Slider.Thumb.Props;

export function CellSliderThumb({ ...rest }: CellSliderThumbProps) {
  return (
    <Slider.Thumb
      {...rest}
      className={classNames(
        'mosuk-cell-slider-thumb',
        styles.thumb,
        rest?.className,
      )}
    />
  );
}