'use client';

import { IMAGE_VIEW_DEFAULT_LOADING } from '@/components/Image/constants/Image.constant';
import { useImage } from '@/components/Image/hooks/useImage.hook';
import styles from '@/components/Image/styles/styles.module.css';
import classNames from 'classnames';
import React, { useLayoutEffect } from 'react';
import type { PropsOf } from '@/types/props-of';
import type {
  CSSProperties,
  ElementType,
  ImgHTMLAttributes,
  ReactNode,
  Ref,
  SyntheticEvent,
} from 'react';

type ImageViewOwnProps<C> = {
  as?: C;
  ref?: Ref<any>;
  src: string | null;
  loading?: ImgHTMLAttributes<HTMLImageElement>['loading'];
  fetchPriority?: ImgHTMLAttributes<HTMLImageElement>['fetchPriority'];
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
  onLoad?: (event: SyntheticEvent<any>) => void;
  onError?: (event: SyntheticEvent<any>) => void;
};

export type ImageViewProps<C = 'img'> = ImageViewOwnProps<C> &
  Omit<
    PropsOf<C>,
    | 'as'
    | 'ref'
    | 'className'
    | 'style'
    | 'children'
    | 'src'
    | 'loading'
    | 'fetchPriority'
    | 'onLoad'
    | 'onError'
  >;

export function ImageView<C = 'img'>({
  as,
  ref,
  src,
  onLoad,
  onError,
  loading = IMAGE_VIEW_DEFAULT_LOADING,
  fetchPriority,
  className,
  style,
  ...rest
}: ImageViewProps<C>) {
  const { shown, instant, cover, reveal, isLoading, setStatus } = useImage();
  const Component = (as ?? 'img') as ElementType;
  const source = src ? src : null;

  useLayoutEffect(() => {
    if (isLoading) {
      return;
    }

    if (!source) {
      setStatus('idle');
      reveal();

      return;
    }

    cover();
    setStatus('loading');
  }, [cover, isLoading, reveal, setStatus, source]);

  if (isLoading || !source) {
    return null;
  }

  const handleLoad = (event: SyntheticEvent<HTMLElement>) => {
    setStatus('loaded');
    reveal();
    onLoad?.(event as never);
  };

  const handleError = (event: SyntheticEvent<HTMLElement>) => {
    setStatus('error');
    reveal();
    onError?.(event as never);
  };

  return (
    <Component
      {...rest}
      ref={ref}
      src={source}
      alt={(rest as { alt?: string }).alt ?? ''}
      loading={loading}
      fetchPriority={fetchPriority ?? (loading === 'eager' ? 'high' : 'low')}
      onLoad={handleLoad}
      onError={handleError}
      data-shown={shown ? true : undefined}
      data-instant={instant || undefined}
      className={classNames('mosuk-image-view', styles.view, className)}
      style={{
        ...style,
        transition: '0ms',
      }}
    />
  );
}

