'use client';

import { ResizableProps } from '@/layout/resizable/.partials/components/component.interface';
import {
  RESIZABLE_DEFAULT_IS_DISABLED,
  RESIZABLE_DEFAULT_ORIENTATION,
} from '@/layout/resizable/.partials/constants/component.constants';
import styles from '@/layout/resizable/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import { Group } from 'react-resizable-panels';

export function Resizable({
  orientation = RESIZABLE_DEFAULT_ORIENTATION,
  isDisabled = RESIZABLE_DEFAULT_IS_DISABLED,
  className,
  children,
  ...rest
}: ResizableProps) {
  return (
    <Group
      {...rest}
      orientation={orientation}
      disabled={isDisabled}
      className={classNames(
        'mosuk-resizable',
        'group/resizable',
        styles.resizable,
        className,
      )}
    >
      {children}
    </Group>
  );
}
