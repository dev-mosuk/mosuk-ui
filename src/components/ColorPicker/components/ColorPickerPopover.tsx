'use client';

import { COLOR_PICKER_POPOVER_DEFAULT_PLACEMENT } from '@/components/ColorPicker/constants/ColorPicker.constant';
import styles from '@/components/ColorPicker/styles/styles.module.css';
import type { ColorPickerPopoverProps } from '@/components/ColorPicker/types/ColorPicker.types';
import classNames from 'classnames';
import React from 'react';
import { Popover as RacPopover } from 'react-aria-components/Popover';

export function ColorPickerPopover({
  children,
  className,
  placement = COLOR_PICKER_POPOVER_DEFAULT_PLACEMENT,
  ...rest
}: ColorPickerPopoverProps) {
  return (
    <RacPopover
      {...rest}
      placement={placement}
      className={classNames(styles.popover, className)}
    >
      {children}
    </RacPopover>
  );
}
