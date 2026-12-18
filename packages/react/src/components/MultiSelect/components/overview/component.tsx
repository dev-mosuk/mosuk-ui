'use client';

import type { MultiSelectOverviewProps } from '@/components/MultiSelect/components/overview/component.interface';
import { MULTI_SELECT_OVERVIEW_DEFAULT_SIDE_OFFSET } from '@/components/MultiSelect/constants/component.constants';
import styles from '@/components/MultiSelect/styles/styles.module.css';
import { Popover } from '@/components/Popover';
import classNames from 'classnames';
import React from 'react';

export function MultiSelectOverview({
  className,
  children,
  sideOffset = MULTI_SELECT_OVERVIEW_DEFAULT_SIDE_OFFSET,
  ...rest
}: MultiSelectOverviewProps) {
  return (
    <Popover.Overview
      {...rest}
      sideOffset={sideOffset}
      className={classNames(
        'mosuk-multi-select-overview',
        styles.overview,
        className,
      )}
    >
      {children}
    </Popover.Overview>
  );
}
