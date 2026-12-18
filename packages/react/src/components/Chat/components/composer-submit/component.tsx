'use client';

import { Button } from '@/components/Button';
import { ChatComposerSubmitProps } from '@/components/Chat/components/composer-submit/component.interface';
import {
  CHAT_STOP_LABEL,
  CHAT_SUBMIT_LABEL,
} from '@/components/Chat/constants/component.constants';
import { useChat } from '@/components/Chat/hooks/hook';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { ArrowUp, Square } from 'lucide-react';
import React from 'react';

export function ChatComposerSubmit({
  as,
  size,
  format,
  variant,
  press,
  isDisabled: isDisabledProp,
  className,
  children,
  onClick,
  ...rest
}: ChatComposerSubmitProps<'button'>) {
  const { isDisabled, isPending, canSubmit, submit, stop } = useChat();

  return (
    <Button
      {...(rest as Button.Props<'button'>)}
      as={as ?? 'button'}
      size={size ?? 7}
      format={format ?? Button.ENUMS.Format.Icon}
      variant={
        variant ??
        (isPending
          ? Button.ENUMS.Variant.Secondary
          : Button.ENUMS.Variant.Primary)
      }
      press={press ?? Button.ENUMS.Press.None}
      type='button'
      aria-label={isPending ? CHAT_STOP_LABEL : CHAT_SUBMIT_LABEL}
      isDisabled={isDisabledProp ?? (isDisabled || (!isPending && !canSubmit))}
      onClick={(event) => {
        onClick?.(event);

        if (event.defaultPrevented) {
          return;
        }

        if (isPending) {
          stop();

          return;
        }

        submit();
      }}
      className={classNames(styles.button, styles.submit, className)}
    >
      {children ??
        (isPending ? (
          <Square className='size-3.5' strokeWidth={1.75} aria-hidden />
        ) : (
          <ArrowUp className='size-4' strokeWidth={1.75} aria-hidden />
        ))}
    </Button>
  );
}
