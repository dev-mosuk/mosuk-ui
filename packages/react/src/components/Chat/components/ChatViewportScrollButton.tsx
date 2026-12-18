'use client';

import { CHAT_SCROLL_LABEL } from '@/components/Chat/constants/Chat.constant';
import { useChatViewportScroll } from '@/components/Chat/hooks/useChatPart.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import { Button } from '@/components/Button';
import classNames from 'classnames';
import { ArrowDown } from 'lucide-react';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export type ChatViewportScrollButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
>;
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
