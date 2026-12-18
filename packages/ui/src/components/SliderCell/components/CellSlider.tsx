import {
  SLIDER_CELL_DEFAULT_ORIENTATION,
  SLIDER_CELL_DEFAULT_VARIANT,
} from '@/components/SliderCell/constants/SliderCell.constant';
import type { CellSliderVariant } from '@/components/SliderCell/enums/SliderCell.enums';
import styles from '@/components/SliderCell/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React, { type CSSProperties } from 'react';

type CellSliderOwnProps = {
  size?: number;
  variant?: CellSliderVariant | `${CellSliderVariant}`;
  isDisabled?: boolean;
  style?: CSSProperties;
};

export type CellSliderProps = CellSliderOwnProps &
  Omit<Slider.Root.Props, 'disabled' | 'orientation' | 'style' | 'size'>;

export function CellSlider({
  size,
  variant = SLIDER_CELL_DEFAULT_VARIANT,
  isDisabled,
  className,
  style,
  ...rest
}: CellSliderProps) {
  return (
    <Slider.Root
      {...rest}
      orientation={SLIDER_CELL_DEFAULT_ORIENTATION}
      disabled={isDisabled}
      data-variant={variant}
      data-size={size != null ? size : undefined}
      style={
        {
          ...(size != null ? { '--cell-slider-size-prop': size } : null),
          ...style,
        } as CSSProperties
      }
      className={classNames(
        'mosuk-cell-slider',
        'group/cell-slider',
        styles.cellSlider,
        className,
      )}
    />
  );
}