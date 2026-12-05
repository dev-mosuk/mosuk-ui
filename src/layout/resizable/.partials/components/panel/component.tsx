'use client';

import { ResizablePanelProps } from '@/layout/resizable/.partials/components/panel/component.interface';
import { RESIZABLE_PANEL_DEFAULT_IS_DISABLED } from '@/layout/resizable/.partials/constants/component.constants';
import styles from '@/layout/resizable/.partials/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import { Panel } from 'react-resizable-panels';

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
