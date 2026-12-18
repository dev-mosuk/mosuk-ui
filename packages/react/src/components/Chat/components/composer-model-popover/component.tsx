'use client';

import { ChatComposerModelPopoverProps } from '@/components/Chat/components/composer-model-popover/component.interface';
import styles from '@/components/Chat/styles/styles.module.css';
import { Popover } from '@/components/Popover';
import classNames from 'classnames';
import React from 'react';

export function ChatComposerModelPopover({
  className,
  children,
  ...rest
}: ChatComposerModelPopoverProps) {
  return (
    <Popover.Overview side='top' align='start'>
      <Popover.Overview.Popup
        {...rest}
        className={classNames(styles.modelPopup, className)}
      >
        {children}
      </Popover.Overview.Popup>
    </Popover.Overview>
  );
}
