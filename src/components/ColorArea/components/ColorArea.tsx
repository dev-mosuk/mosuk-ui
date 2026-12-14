'use client';

import { COLOR_AREA_DEFAULT_IS_SHOW_DOTS } from '@/components/ColorArea/constants/ColorArea.constant';
import styles from '@/components/ColorArea/styles/styles.module.css';
import type { ColorAreaProps } from '@/components/ColorArea/types/ColorArea.types';
import classNames from 'classnames';
import type { CSSProperties } from 'react';
import React from 'react';
import { ColorArea as RacColorArea } from 'react-aria-components/ColorArea';

export function ColorArea({
  isShowDots = COLOR_AREA_DEFAULT_IS_SHOW_DOTS,
  className,
  style,
  ...rest
}: ColorAreaProps) {
  return (
    <RacColorArea
      {...rest}
      data-show-dots={isShowDots ? 'true' : undefined}
      className={classNames(
        'mosuk-color-area',
        'group/color-area',
        styles.colorArea,
        className,
      )}
      style={(renderProps) => {
        const userStyle =
          typeof style === 'function' ? style(renderProps) : style;

        return {
          '--color-area-background': renderProps.defaultStyle.background,
          ...userStyle,
        } as CSSProperties;
      }}
    />
  );
}
