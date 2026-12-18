'use client';

import { ColorSliderContext } from '@/components/ColorSlider/contexts/ColorSlider.context';
import styles from '@/components/ColorSlider/styles/styles.module.css';
import type { ColorSliderTrackProps } from '@/components/ColorSlider/types/ColorSlider.types';
import classNames from 'classnames';
import React, { use, useMemo } from 'react';
import { SliderTrack as RacSliderTrack } from 'react-aria-components/ColorSlider';

export function ColorSliderTrack({
  children,
  className,
  style,
  ...rest
}: ColorSliderTrackProps) {
  const { channel, state } = use(ColorSliderContext);
  const displayColor = state?.state?.getDisplayColor();

  const edgeColors = useMemo(() => {
    if (!displayColor || !channel) {
      return { end: 'transparent', start: 'transparent' };
    }

    const range = displayColor.getChannelRange(
      channel as Parameters<typeof displayColor.getChannelRange>[0],
    );
    const startColor = displayColor.withChannelValue(
      channel as Parameters<typeof displayColor.withChannelValue>[0],
      range.minValue,
    );
    const endColor = displayColor.withChannelValue(
      channel as Parameters<typeof displayColor.withChannelValue>[0],
      range.maxValue,
    );

    return {
      end: endColor.toString('css'),
      start: startColor.toString('css'),
    };
  }, [channel, displayColor]);

  return (
    <RacSliderTrack
      {...rest}
      className={classNames(styles.track, className)}
      style={({ defaultStyle, ...renderRest }) => ({
        '--track-end-color': edgeColors.end,
        '--track-start-color': edgeColors.start,
        background: `${defaultStyle.background}, repeating-conic-gradient(var(--color-zinc-200) 0% 25%, var(--color-zinc-100) 0% 50%) 50% / calc(var(--spacing) * 4) calc(var(--spacing) * 4)`,
        ...(typeof style === 'function'
          ? style({ defaultStyle, ...renderRest })
          : style),
      })}
    >
      {children}
    </RacSliderTrack>
  );
}
