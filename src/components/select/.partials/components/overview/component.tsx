'use client';

import { Popover } from '@/components/popover';
import type { SelectOverviewProps } from '@/components/select/.partials/components/overview/component.interface';
import { SELECT_OVERVIEW_DEFAULT_SIDE_OFFSET } from '@/components/select/.partials/constants/component.constants';
import styles from '@/components/select/.partials/styles/component.module.css';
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
