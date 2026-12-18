import { ChatMessageAvatar } from '@/components/Chat/components/ChatMessageAvatar';
import {
  ChatMessageStatus,
  type ChatMessageVariant,
} from '@/components/Chat/enums/ChatMessage.enums';
import {
  CHAT_MESSAGE_DEFAULT_SIDE,
  CHAT_MESSAGE_DEFAULT_STATUS,
  CHAT_MESSAGE_DEFAULT_VARIANT,
} from '@/components/Chat/constants/Chat.constant';
import styles from '@/components/Chat/styles/styles.module.css';
import classNames from 'classnames';
import { Check, CheckCheck } from 'lucide-react';
import React, {
  Children,
  isValidElement,
  type HTMLAttributes,
  type ReactNode,
} from 'react';

export type ChatMessageSide = 'start' | 'end';

export interface ChatMessageProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ChatMessageVariant | `${ChatMessageVariant}`;
  side?: ChatMessageSide;
  time?: ReactNode;
  status?: ChatMessageStatus | `${ChatMessageStatus}` | null;
}
function isAvatarElement(child: ReactNode): boolean {
  return isValidElement(child) && child.type === ChatMessageAvatar;
}

export function ChatMessage({
  variant = CHAT_MESSAGE_DEFAULT_VARIANT,
  side = CHAT_MESSAGE_DEFAULT_SIDE,
  time,
  status = CHAT_MESSAGE_DEFAULT_STATUS,
  children,
  ...rest
}: ChatMessageProps) {
  const childList = Children.toArray(children);
  const avatars = childList.filter(isAvatarElement);
  const content = childList.filter((child) => !isAvatarElement(child));
  const isPlain = variant === 'plain';
  const showStatus =
    status === ChatMessageStatus.Send || status === ChatMessageStatus.Read;
  const showFooter = !isPlain && (time != null || showStatus);

  return (
    <div
      {...rest}
      data-variant={variant}
      data-side={side}
      className={classNames(
        'mosuk-chat-message',
        'group/chat-message',
        styles.message,
        rest?.className,
      )}
    >
      {avatars}
      <div className={styles.bubble}>
        {content.length > 0 ? (
          <div className={styles.content}>{content}</div>
        ) : null}
        {showFooter ? (
          <div className={styles.footer}>
            {time != null ? <span className={styles.time}>{time}</span> : null}
            {showStatus ? (
              status === ChatMessageStatus.Read ? (
                <CheckCheck
                  className={classNames(styles.status, styles.read)}
                  strokeWidth={1.75}
                  aria-label='Read'
                />
              ) : (
                <Check
                  className={classNames(styles.status, styles.send)}
                  strokeWidth={1.75}
                  aria-label='Sent'
                />
              )
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
