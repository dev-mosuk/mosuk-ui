import { CellSliderThumb } from '@/components/SliderCell/components/thumb/component';
import { CellSliderTrackProps } from '@/components/SliderCell/components/track/component.interface';
import styles from '@/components/SliderCell/styles/styles.module.css';
import { Slider } from '@base-ui/react/slider';
import classNames from 'classnames';
import React, { Children, isValidElement, type ReactElement, type ReactNode } from 'react';

function isThumb(child: ReactNode): child is ReactElement {
  return isValidElement(child) && child.type === CellSliderThumb;
}

export function CellSliderTrack({
  children,
  className,
  ...rest
}: CellSliderTrackProps) {
  const childArray = Children.toArray(children);
  const thumbs: ReactElement[] = [];
  const trackChildren: ReactNode[] = [];

  for (const child of childArray) {
    if (isThumb(child)) {
      thumbs.push(child);
    } else {
      trackChildren.push(child);
    }
  }

  return (
    <Slider.Control
      className={classNames('mosuk-cell-slider-control', styles.control)}
    >
      <Slider.Track
        {...rest}
        className={classNames(
          'mosuk-cell-slider-track',
          styles.track,
          className,
        )}
      >
        {trackChildren}
      </Slider.Track>
      {thumbs}
    </Slider.Control>
  );
}
