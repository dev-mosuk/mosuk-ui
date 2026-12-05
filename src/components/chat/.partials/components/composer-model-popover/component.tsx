'use client';

import { ChatComposerModelPopoverProps } from '@/components/chat/.partials/components/composer-model-popover/component.interface';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { Popover } from '@/components/popover';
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
