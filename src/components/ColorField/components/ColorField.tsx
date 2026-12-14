'use client';

import { COLOR_FIELD_DEFAULT_IS_FULL_WIDTH } from '@/components/ColorField/constants/ColorField.constant';
import styles from '@/components/ColorField/styles/styles.module.css';
import type { ColorFieldProps } from '@/components/ColorField/types/ColorField.types';
import classNames from 'classnames';
import React from 'react';
import { ColorField as RacColorField } from 'react-aria-components/ColorField';

export function ColorField({
  isFullWidth = COLOR_FIELD_DEFAULT_IS_FULL_WIDTH,
  className,
  isRequired,
  ...rest
}: ColorFieldProps) {
  return (
    <RacColorField
      {...rest}
      isRequired={isRequired}
      data-full-width={isFullWidth ? 'true' : undefined}
      className={classNames(
        'mosuk-color-field',
        'group/color-field',
        styles.colorField,
        className,
      )}
    />
  );
}
