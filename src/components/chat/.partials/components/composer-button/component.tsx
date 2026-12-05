'use client';

import { Button } from '@/components/button';
import { ChatComposerButtonProps } from '@/components/chat/.partials/components/composer-button/component.interface';
import { useChat } from '@/components/chat/.partials/hooks/hook';
import styles from '@/components/chat/.partials/styles/styles.module.css';
import classNames from 'classnames';
import { Baseline } from 'lucide-react';
import React from 'react';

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
