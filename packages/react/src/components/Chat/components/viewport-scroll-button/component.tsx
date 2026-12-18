'use client';

import { Button } from '@/components/Button';
import { ChatViewportScrollButtonProps } from '@/components/Chat/components/viewport-scroll-button/component.interface';
import { CHAT_SCROLL_LABEL } from '@/components/Chat/constants/component.constants';
import { useChatViewportScroll } from '@/components/Chat/hooks/part';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { ArrowDown } from 'lucide-react';
import React from 'react';

export function ChatViewportScrollButton({
  className,
  onClick,
  ...rest
}: ChatViewportScrollButtonProps) {
  const { isAtBottom, scrollToBottom } = useChatViewportScroll();

  if (isAtBottom) {
    return null;
  }

  return (
    <Button
      {...rest}
      type='button'
      size={8}
      format={Button.ENUMS.Format.Icon}
      variant={Button.ENUMS.Variant.Secondary}
      press={Button.ENUMS.Press.None}
      aria-label={CHAT_SCROLL_LABEL}
      onClick={(event) => {
        onClick?.(event);

        if (!event.defaultPrevented) {
          scrollToBottom();
        }
      }}
      className={classNames(styles.scrollButton, className)}
    >
      <ArrowDown className='size-4' strokeWidth={1.75} aria-hidden />
    </Button>
  );
}
