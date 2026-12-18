'use client';

import { Popover } from '@/components/Popover';
import type { SelectOverviewProps } from '@/components/Select/components/overview/component.interface';
import { SELECT_OVERVIEW_DEFAULT_SIDE_OFFSET } from '@/components/Select/constants/component.constants';
import styles from '@/components/Select/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function SelectOverview({
  className,
  children,
  sideOffset = SELECT_OVERVIEW_DEFAULT_SIDE_OFFSET,
  ...rest
}: SelectOverviewProps) {
  return (
    <Popover.Overview
      {...rest}
      sideOffset={sideOffset}
      className={classNames(
        'mosuk-select-overview',
        styles.overview,
        className,
      )}
    >
      {children}
    </Popover.Overview>
  );
}
