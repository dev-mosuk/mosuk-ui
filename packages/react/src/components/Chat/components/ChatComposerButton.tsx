'use client';

import { useChat } from '@/components/Chat/hooks/useChat.hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { Baseline } from 'lucide-react';
import React from 'react';
import { Button } from '@/components/Button';

export type ChatComposerButtonProps<C = 'button'> = Button.Props<C>;
export function ChatComposerButton<C = 'button'>({
  as,
  size,
  format,
  variant,
  press,
  isDisabled: isDisabledProp,
  className,
  children,
  ...rest
}: ChatComposerButtonProps<C>) {
  const { isDisabled } = useChat();
  const content =
    children ?? (
      <Baseline className='size-4' strokeWidth={1.75} aria-hidden />
    );

  return (
    <Button
      {...(rest as Button.Props<C>)}
      as={(as ?? 'button') as C}
      size={size ?? 7}
      format={format ?? Button.ENUMS.Format.Icon}
      variant={variant ?? Button.ENUMS.Variant.Secondary}
      press={press ?? Button.ENUMS.Press.None}
      isDisabled={isDisabledProp ?? isDisabled}
      className={classNames(
        'mosuk-chat-composer-button',
        styles.button,
        className,
      )}
    >
      {content}
    </Button>
  );
}
