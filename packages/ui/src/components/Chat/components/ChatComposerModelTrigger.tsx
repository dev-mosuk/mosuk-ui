'use client';

import { CHAT_MODEL_LABEL } from '@/components/Chat/constants/Chat.constant';
import { useChatModel } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import { Popover } from '@/components/Popover';
import classNames from 'classnames';
import { ChevronUp } from 'lucide-react';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export type ChatComposerModelTriggerProps =
  ButtonHTMLAttributes<HTMLButtonElement>;
export function ChatComposerModelTrigger({
  className,
  children,
  ...rest
}: ChatComposerModelTriggerProps) {
  const { selected } = useChatModel();

  return (
    <Popover.Open
      {...rest}
      type='button'
      className={classNames(styles.modelTrigger, className)}
    >
      {children ?? (
        <>
          <span>{selected?.name ?? CHAT_MODEL_LABEL}</span>
          <ChevronUp className='size-4' strokeWidth={1.75} aria-hidden />
        </>
      )}
    </Popover.Open>
  );
}
