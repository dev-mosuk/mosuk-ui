'use client';
import { FileContext } from '@/components/File/contexts/File.context';
import styles from '@/components/File/styles/styles.module.css';
import classNames from 'classnames';
import React, {
  type CSSProperties,
  type ElementType,
  type SyntheticEvent,
  useContext,
  useLayoutEffect,
  useRef,
} from 'react';
import type { PropsOf } from '@/types/props-of';
import type { ReactNode, Ref } from 'react';

type FileViewOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  src?: string | null;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
  onLoad?: (event: SyntheticEvent<any>) => void;
  onError?: (event: SyntheticEvent<any>) => void;
};

export type FileViewProps<C = 'img'> = FileViewOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'children'
    | 'src'
    | 'onLoad'
    | 'onError'
  >;

export function FileView<C = 'img'>({
  as,
  ref,
  src,
  onLoad,
  onError,
  className,
  style,
  ...rest
}: FileViewProps<C>) {
  const context = useContext(FileContext);
  const node = useRef<HTMLElement | null>(null);
  const Component = (as ?? 'img') as ElementType;
  const source = src ?? null;
  const status = context?.status ?? 'idle';
  const setStatus = context?.setStatus;
  const setSrc = context?.setSrc;

  useLayoutEffect(() => {
    if (!setSrc) {
      return;
    }

    setSrc(source);

    return () => {
      setSrc(null);
    };
  }, [setSrc, source]);

  useLayoutEffect(() => {
    if (!setStatus) {
      return;
    }

    if (!source) {
      setStatus('idle');

      return;
    }

    setStatus('loading');

    const element = node.current;

    if (
      element instanceof HTMLImageElement &&
      element.complete &&
      element.naturalWidth > 0
    ) {
      setStatus('loaded');
    }
  }, [setStatus, source]);

  if (!context || !setStatus || !setSrc) {
    throw new Error('File.View must be used inside File');
  }

  const handleLoad = (event: SyntheticEvent<HTMLElement>) => {
    setStatus('loaded');
    onLoad?.(event as never);
  };

  const handleError = (event: SyntheticEvent<HTMLElement>) => {
    setStatus('error');
    onError?.(event as never);
  };

  if (!source || status === 'error') {
    return null;
  }

  return (
    <Component
      {...rest}
      ref={(value: HTMLElement | null) => {
        node.current = value;

        if (typeof ref === 'function') {
          ref(value);

          return;
        }

        if (ref) {
          ref.current = value;
        }
      }}
      src={source}
      alt={(rest as { alt?: string }).alt ?? ''}
      data-loaded={status === 'loaded' || undefined}
      onLoad={handleLoad}
      onError={handleError}
      className={classNames('mosuk-file-view', styles.view, className)}
      style={
        {
          ...style,
          ...(status !== 'loaded' ? { opacity: 0 } : null),
        } as CSSProperties
      }
    />
  );
}
