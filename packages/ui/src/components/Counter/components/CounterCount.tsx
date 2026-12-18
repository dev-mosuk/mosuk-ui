'use client';

import { useCounterCountAnimation } from '@/components/Counter/hooks/useCounter.hook';
import styles from '@/components/Counter/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType, useCallback, useRef } from 'react';
import type { PropsOf } from '@/types/props-of';
import type { CSSProperties, Ref } from 'react';

export type CounterCountProps<C = 'span'> = {
  as?: C;
  ref?: Ref<any>;
  children?: never;
  className?: string;
  style?: CSSProperties;
} & Omit<PropsOf<C>, 'as' | 'ref' | 'children' | 'className' | 'style'>;

export function CounterCount<C = 'span'>({
  as,
  ref: externalRef,
  className,
  style,
  ...rest
}: CounterCountProps<C>) {
  const Component = (as || 'span') as ElementType;
  const ref = useRef<HTMLElement | null>(null);

  useCounterCountAnimation(ref);

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      ref.current = node;

      if (!externalRef) {
        return;
      }

      if (typeof externalRef === 'function') {
        externalRef(node);
      } else {
        (externalRef as React.MutableRefObject<HTMLElement | null>).current =
          node;
      }
    },
    [externalRef],
  );

  return (
    <Component
      {...rest}
      ref={setRefs}
      className={classNames('mosuk-counter', styles.counter, className)}
      data-animation='count'
      style={style as React.CSSProperties}
    >
      0
    </Component>
  );
}

