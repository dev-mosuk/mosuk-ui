'use client';

import styles from '@/components/Chat/styles/styles.module.css';
import { Image } from '@/components/Image';
import classNames from 'classnames';
import React from 'react';

export type ChatMessageAvatarProps = Omit<Image.Props, 'children'> & {
  src?: string;
  alt?: string;
  fallback?: string;
};
export function ChatMessageAvatar({
  src,
  alt,
  fallback,
  ...rest
}: ChatMessageAvatarProps) {
  const label = fallback?.trim().slice(0, 2) || alt?.slice(0, 2) || '?';

  return (
    <Image
      {...rest}
      className={classNames(
        'mosuk-chat-message-avatar',
        styles.avatar,
        rest?.className,
      )}
    >
      <Image.Loader />
      <Image.View src={src ?? null} alt={alt ?? ''} className={styles.image} />
      <Image.Fallback aria-hidden={!alt} className={styles.fallback}>
        {label}
      </Image.Fallback>
    </Image>
  );
}
