'use client';

import styles from '@/components/ColorPicker/styles/styles.module.css';
import type { ColorPickerProps } from '@/components/ColorPicker/types/ColorPicker.types';
import classNames from 'classnames';
import React from 'react';
import { ColorPicker as RacColorPicker } from 'react-aria-components/ColorPicker';
import { DialogTrigger as RacDialogTrigger } from 'react-aria-components/Dialog';

export function ColorPicker({
  children,
  className,
  ...rest
}: ColorPickerProps) {
  return (
    <RacColorPicker {...rest}>
      <RacDialogTrigger>
        <div
          className={classNames(
            'mosuk-color-picker',
            'group/color-picker',
            styles.colorPicker,
            className,
          )}
        >
          {children}
        </div>
      </RacDialogTrigger>
    </RacColorPicker>
  );
}
