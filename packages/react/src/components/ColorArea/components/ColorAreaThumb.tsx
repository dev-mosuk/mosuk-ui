'use client';

import styles from '@/components/ColorArea/styles/styles.module.css';
import type { ColorAreaThumbProps } from '@/components/ColorArea/types/ColorArea.types';
import classNames from 'classnames';
import type { CSSProperties } from 'react';
import React from 'react';
import { ColorThumb as RacColorThumb } from 'react-aria-components/ColorThumb';

export function ColorAreaThumb({
  className,
  style,
  ...rest
}: ColorAreaThumbProps) {
  return (
    <RacColorThumb
      {...rest}
      className={classNames(styles.thumb, className)}
      style={(renderProps) => {
        const userStyle =
          typeof style === 'function' ? style(renderProps) : style;

        return {
          '--color-area-thumb-color': renderProps.defaultStyle.backgroundColor,
          ...userStyle,
        } as CSSProperties;
      }}
    />
  );
}
