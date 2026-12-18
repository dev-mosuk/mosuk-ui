'use client';

import { ChatComposerModelItemProps } from '@/components/Chat/components/composer-model-item/component.interface';
import { useChatModel } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';

export function ChatComposerModelItem({
  model,
  className,
  children,
  onClick,
  ...rest
}: ChatComposerModelItemProps) {
  const { value, select } = useChatModel();

  return (
    <button
      {...rest}
      type='button'
      aria-selected={value === model.id}
      disabled={model.isDisabled}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          select(model.id);
        }
      }}
      className={classNames(styles.modelItem, className)}
    >
      <span>{model.name}</span>
      {children}
    </button>
  );
}
