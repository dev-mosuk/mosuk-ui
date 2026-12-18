import styles from '@/components/Slider/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React from 'react';

export type SliderThumbProps = Slider.Thumb.Props;

export function SliderThumb({ ...rest }: SliderThumbProps) {
  return (
    <Slider.Thumb
      {...rest}
      className={classNames(
        'mosuk-slider-thumb',
        styles.thumb,
        rest?.className,
      )}
    />
  );
}
