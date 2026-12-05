'use client';

import { ChatComposerModelTriggerProps } from '@/components/chat/.partials/components/composer-model-trigger/component.interface';
import { CHAT_MODEL_LABEL } from '@/components/chat/.partials/constants/component.constants';
import { useChatModel } from '@/components/chat/.partials/hooks/part';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import { Popover } from '@/components/popover';
import classNames from 'classnames';
import { ChevronUp } from 'lucide-react';
import React from 'react';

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
