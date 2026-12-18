'use client';

import type { CounterCountProps } from '@/components/Counter/components/count/component.interface';
import { useCounterCountAnimation } from '@/components/Counter/hooks/hook';
import styles from '@/components/Counter/styles/styles.module.css';
import classNames from 'classnames';
import React, { type ElementType, useCallback, useRef } from 'react';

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
