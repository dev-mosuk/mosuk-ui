'use client';
import { FileContext } from '@/components/File/contexts/File.context';
import styles from '@/components/File/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  type ElementType,
  useContext,
  useEffect,
  useState,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, ReactNode, Ref } from 'react';

type FileFallbackOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  delayMs?: number;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
};

export type FileFallbackProps<C = 'span'> = FileFallbackOwnProps<C> &
  Omit<PropsOf<C>, 'as' | 'ref' | 'className' | 'style' | 'children'>;

export function FileFallback<C = 'span'>({
  as,
  ref,
  delayMs,
  className,
  ...rest
}: FileFallbackProps<C>) {
  const context = useContext(FileContext);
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
    throw new Error('File.Fallback must be used inside File');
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
      className={classNames('mosuk-file-fallback', styles.fallback, className)}
    >
      {rest?.children}
    </Component>
  );
}
