'use client';

import {
  CHAT_ACTIONS_COPIED_LABEL,
  CHAT_ACTIONS_COPY_LABEL,
} from '@/components/Chat/constants/Chat.constant';
import styles from '@/components/Chat/styles/styles.module.css';
import { Button } from '@/components/Button';
import { Tooltip } from '@/components/Tooltip';
import classNames from 'classnames';
import { Check, Copy } from 'lucide-react';
import React, { useEffect, useState, type MouseEvent } from 'react';
import type { ButtonHTMLAttributes } from 'react';

export interface ChatMessageActionsCopyProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  text: string;
}
const COPIED_TIMEOUT = 1500;

export function ChatMessageActionsCopy({
  text,
  className,
  onClick,
  ...rest
}: ChatMessageActionsCopyProps) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIsCopied(false);
    }, COPIED_TIMEOUT);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isCopied]);

  const label = isCopied ? CHAT_ACTIONS_COPIED_LABEL : CHAT_ACTIONS_COPY_LABEL;

  return (
    <Tooltip>
      <Tooltip.Open
        {...rest}
        as={Button}
        type='button'
        size={8}
        format={Button.ENUMS.Format.Icon}
        variant={Button.ENUMS.Variant.Ghost}
        press={Button.ENUMS.Press.None}
        aria-label={label}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);

          if (event.defaultPrevented) {
            return;
          }

          void navigator.clipboard?.writeText(text).then(() => {
            setIsCopied(true);
          });
        }}
        className={classNames(styles.action, className)}
      >
        {isCopied ? (
          <Check className='size-4' strokeWidth={1.75} aria-hidden />
        ) : (
          <Copy className='size-4' strokeWidth={1.75} aria-hidden />
        )}
      </Tooltip.Open>
      <Tooltip.Content>{label}</Tooltip.Content>
    </Tooltip>
  );
}
