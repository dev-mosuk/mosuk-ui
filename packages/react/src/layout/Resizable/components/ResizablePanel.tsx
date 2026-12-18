'use client';

import { RESIZABLE_PANEL_DEFAULT_IS_DISABLED } from '@/layout/Resizable/constants/Resizable.constant';
import styles from '@/layout/Resizable/styles/styles.module.css';
import type { PanelProps } from 'react-resizable-panels';
import classNames from 'classnames';
import React from 'react';
import { Panel } from 'react-resizable-panels';

export type ResizablePanelProps = Omit<PanelProps, 'disabled'> & {
  isDisabled?: boolean;
};

export function ResizablePanel({
  isDisabled = RESIZABLE_PANEL_DEFAULT_IS_DISABLED,
  className,
  children,
  ...rest
}: ResizablePanelProps) {
  return (
    <Panel
      {...rest}
      disabled={isDisabled}
      className={classNames('mosuk-resizable-panel', styles.panel, className)}
    >
      {children}
    </Panel>
  );
}