'use client';

import { useChatModel } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import React from 'react';
import type { ChatComposerModel } from '@/components/Chat/components/ChatComposerModel';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ChatComposerModelItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  model: ChatComposerModel;
  children?: ReactNode;
}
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
