'use client';

import styles from '@/components/Chat/styles/styles.module.css';
import { Image } from '@/components/Image';
import classNames from 'classnames';
import { Images } from 'lucide-react';
import React from 'react';
import type { ButtonHTMLAttributes } from 'react';

export interface ChatMessageImageProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  src: string;
  alt?: string;
}
export function ChatMessageImage({ src, alt, ...rest }: ChatMessageImageProps) {
  return (
    <button
      type='button'
      {...rest}
      className={classNames(
        'mosuk-chat-message-image',
        styles.photo,
        rest?.className,
      )}
    >
      <Image className={styles.frame}>
        <Image.Loader />
        <Image.View src={src} alt={alt || 'Image'} className={styles.media} />
        <Image.Fallback>
          <Images aria-hidden strokeWidth={1.25} />
        </Image.Fallback>
      </Image>
    </button>
  );
}
