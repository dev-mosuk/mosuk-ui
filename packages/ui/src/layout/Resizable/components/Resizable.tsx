'use client';

import {
  RESIZABLE_DEFAULT_IS_DISABLED,
  RESIZABLE_DEFAULT_ORIENTATION,
} from '@/layout/Resizable/constants/Resizable.constant';
import styles from '@/layout/Resizable/styles/styles.module.css';
import type { GroupProps } from 'react-resizable-panels';
import classNames from 'classnames';
import React from 'react';
import { Group } from 'react-resizable-panels';

export type ResizableProps = Omit<GroupProps, 'disabled'> & {
  isDisabled?: boolean;
};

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