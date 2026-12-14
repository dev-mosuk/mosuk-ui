'use client';

import { ColorSwatchPickerItemContext } from '@/components/ColorSwatchPicker/contexts/ColorSwatchPicker.context';
import styles from '@/components/ColorSwatchPicker/styles/styles.module.css';
import type { ColorSwatchPickerItemProps } from '@/components/ColorSwatchPicker/types/ColorSwatchPicker.types';
import classNames from 'classnames';
import type { CSSProperties } from 'react';
import React from 'react';
import { ColorSwatchPickerItem as RacColorSwatchPickerItem } from 'react-aria-components/ColorSwatchPicker';

export function ColorSwatchPickerItem({
  children,
  className,
  ...rest
}: ColorSwatchPickerItemProps) {
  return (
    <RacColorSwatchPickerItem
      {...rest}
      className={classNames(styles.item, className)}
      style={(renderProps) =>
        ({
          '--color-swatch-current': renderProps.color.toString('css'),
        }) as CSSProperties
      }
    >
      {(renderProps) => (
        <ColorSwatchPickerItemContext.Provider value={{ state: renderProps }}>
          {typeof children === 'function' ? children(renderProps) : children}
        </ColorSwatchPickerItemContext.Provider>
      )}
    </RacColorSwatchPickerItem>
  );
}
