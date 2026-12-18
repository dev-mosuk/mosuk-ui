'use client';

import {
  SCROLL_SHADOW_DEFAULT_IS_ENABLED,
  SCROLL_SHADOW_DEFAULT_OFFSET,
  SCROLL_SHADOW_DEFAULT_ORIENTATION,
  SCROLL_SHADOW_DEFAULT_SCROLLBAR,
  SCROLL_SHADOW_DEFAULT_VARIANT,
  SCROLL_SHADOW_DEFAULT_VISIBILITY
} from '@/components/ScrollShadow/constants/ScrollShadow.constant';
import { useScrollShadow } from '@/components/ScrollShadow/hooks/useScrollShadow.hook';
import styles from '@/components/ScrollShadow/styles/styles.module.css';
import classNames from 'classnames';
import React, { useCallback, useRef } from 'react';
import type { ScrollShadowVariant } from '@/components/ScrollShadow/enums/ScrollShadow.enums';
import type { ComponentPropsWithoutRef, CSSProperties, Ref } from 'react';

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') {
    ref(value);

    return;
  }

  if (ref) {
    (ref as { current: T | null }).current = value;
  }
}

export type ScrollShadowVisibility =
  | 'auto'
  | 'both'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'none';

export type ScrollShadowEdgeVisibility = Exclude<
  ScrollShadowVisibility,
  'auto'
>;

export type ScrollShadowProps = {
  ref?: Ref<HTMLDivElement>;
  orientation?: 'vertical' | 'horizontal';
  size?: number;
  offset?: number;
  scrollbar?: number;
  isEnabled?: boolean;
  visibility?: ScrollShadowVisibility;
  variant?: ScrollShadowVariant | `${ScrollShadowVariant}`;
  onVisibilityChange?: (visibility: ScrollShadowEdgeVisibility) => void;
} & Omit<ComponentPropsWithoutRef<'div'>, 'ref'>;

export function ScrollShadow({
  ref,
  orientation = SCROLL_SHADOW_DEFAULT_ORIENTATION,
  size,
  offset = SCROLL_SHADOW_DEFAULT_OFFSET,
  scrollbar = SCROLL_SHADOW_DEFAULT_SCROLLBAR,
  isEnabled = SCROLL_SHADOW_DEFAULT_IS_ENABLED,
  visibility = SCROLL_SHADOW_DEFAULT_VISIBILITY,
  variant = SCROLL_SHADOW_DEFAULT_VARIANT,
  onVisibilityChange,
  style,
  ...rest
}: ScrollShadowProps) {
  const internalRef = useRef<HTMLDivElement>(null);

  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      internalRef.current = node;
      assignRef(ref, node);
    },
    [ref],
  );

  useScrollShadow({
    containerRef: internalRef,
    isEnabled,
    offset,
    onVisibilityChange,
    orientation,
    visibility
  });

  return (
    <div
      {...rest}
      ref={setRef}
      data-orientation={orientation}
      data-scroll-shadow-mode={
        visibility === 'auto' && isEnabled ? 'auto' : 'manual'
      }
      data-scrollbar={scrollbar}
      data-variant={variant}
      style={
        {
          ...(size != null ? { '--scroll-shadow-size-prop': `${size}px` } : null),
          '--scroll-shadow-offset': `${offset}px`,
          '--scroll-shadow-scrollbar': scrollbar,
          ...style
        } as CSSProperties
      }
      className={classNames(
        'mosuk-scroll-shadow',
        'group/scroll-shadow',
        styles.scrollShadow,
        rest?.className,
      )}
    >
      {rest?.children}
    </div>
  );
}

