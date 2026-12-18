'use client';

import { useImage } from '@/components/Image/hooks/useImage.hook';
import styles from '@/components/Image/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType, useEffect, useState } from 'react';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, ReactNode, Ref } from 'react';

type ImageFallbackOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  delayMs?: number;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type ImageFallbackProps<C = 'span'> = ImageFallbackOwnProps<C> &
  Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'style' | 'children'>;

export function ImageFallback<C = 'span'>({
  as,
  ref,
  delayMs,
  className,
  ...rest
}: ImageFallbackProps<C>) {
  const { status } = useImage();
  const Component = (as ?? 'span') as ElementType;
  const [isDelayPassed, setIsDelayPassed] = useState(
    delayMs == null || delayMs <= 0,
  );

  useEffect(() => {
    if (delayMs == null || delayMs <= 0) {
      setIsDelayPassed(true);

      return;
    }

    setIsDelayPassed(false);

    const timer = window.setTimeout(() => {
      setIsDelayPassed(true);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [delayMs]);

  if (status === 'loaded') {
    return null;
  }

  if (!isDelayPassed) {
    return null;
  }

  return (
    <Component
      {...rest}
      ref={ref}
      className={classNames(
        'mosuk-image-fallback',
        styles.fallback,
        className,
      )}
    >
      {rest?.children}
    </Component>
  );
}

