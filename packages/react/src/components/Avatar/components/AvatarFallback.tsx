'use client';

import { AvatarContext } from '@/components/Avatar/contexts/Avatar.context';
import styles from '@/components/Avatar/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  type ElementType,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, ReactNode, Ref } from 'react';

type AvatarFallbackOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  delayMs?: number;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type AvatarFallbackProps<C = 'span'> = AvatarFallbackOwnProps<C> &
  Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'style' | 'children'>;

export function AvatarFallback<C = 'span'>({
  as,
  ref,
  delayMs,
  className,
  ...rest
}: AvatarFallbackProps<C>) {
  const context = useContext(AvatarContext);
  const Component = (as ?? 'span') as ElementType;
  const status = context?.status ?? 'idle';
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

  if (!context) {
    throw new Error('Avatar.Fallback must be used inside Avatar');
  }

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
        'mosuk-avatar-fallback',
        styles.fallback,
        className,
      )}
    >
      {rest?.children}
    </Component>
  );
}

