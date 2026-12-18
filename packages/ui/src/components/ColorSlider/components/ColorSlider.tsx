'use client';

import { COLOR_SLIDER_DEFAULT_ORIENTATION } from '@/components/ColorSlider/constants/ColorSlider.constant';
import { ColorSliderContext } from '@/components/ColorSlider/contexts/ColorSlider.context';
import styles from '@/components/ColorSlider/styles/styles.module.css';
import type { ColorSliderProps } from '@/components/ColorSlider/types/ColorSlider.types';
import { getValidColorSpace } from '@/components/ColorSlider/utilities/getValidColorSpace.util';
import classNames from 'classnames';
import React, { useMemo } from 'react';
import { ColorSlider as RacColorSlider } from 'react-aria-components/ColorSlider';

export function ColorSlider({
  channel,
  children,
  className,
  colorSpace,
  orientation = COLOR_SLIDER_DEFAULT_ORIENTATION,
  ...rest
}: ColorSliderProps) {
  const validColorSpace = getValidColorSpace(channel, colorSpace);

  const contextChannel = useMemo(() => channel, [channel]);

  return (
    <RacColorSlider
      channel={channel}
      colorSpace={validColorSpace}
      orientation={orientation}
      {...rest}
      className={classNames(
        'mosuk-color-slider',
        'group/color-slider',
        styles.colorSlider,
        className,
      )}
    >
      {(values) => (
        <ColorSliderContext.Provider
          value={{ channel: contextChannel, state: values }}
        >
          {typeof children === 'function' ? children(values) : children}
        </ColorSliderContext.Provider>
      )}
    </RacColorSlider>
  );
}
