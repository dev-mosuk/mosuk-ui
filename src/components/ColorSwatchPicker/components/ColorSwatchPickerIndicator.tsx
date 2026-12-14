'use client';

import { ColorSwatchPickerItemContext } from '@/components/ColorSwatchPicker/contexts/ColorSwatchPicker.context';
import styles from '@/components/ColorSwatchPicker/styles/styles.module.css';
import type { ColorSwatchPickerIndicatorProps } from '@/components/ColorSwatchPicker/types/ColorSwatchPicker.types';
import { getColorLuminance } from '@/components/ColorSwatchPicker/utilities/getColorLuminance.util';
import classNames from 'classnames';
import { Check } from 'lucide-react';
import React, { use } from 'react';

export function ColorSwatchPickerIndicator({
  children,
  className,
}: ColorSwatchPickerIndicatorProps) {
  const { state } = use(ColorSwatchPickerItemContext);
  const isLightColor = state?.color
    ? getColorLuminance(state.color) > 0.5
    : false;

  const content =
    typeof children === 'function'
      ? children(state ?? ({} as NonNullable<typeof state>))
      : (children ?? <Check aria-hidden strokeWidth={2.5} />);

  return (
    <span
      aria-hidden
      data-light-color={isLightColor ? 'true' : undefined}
      className={classNames(styles.indicator, className)}
    >
      {content}
    </span>
  );
}
