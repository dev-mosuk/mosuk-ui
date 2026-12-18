'use client';

import { CounterCount } from '@/components/Counter/components/CounterCount';
import { CounterFlip } from '@/components/Counter/components/CounterFlip';
import { COUNTER_DEFAULT_ANIMATION } from '@/components/Counter/constants/Counter.constant';
import { CounterAnimation } from '@/components/Counter/enums/Counter.enums';
import { CounterProvider } from '@/components/Counter/providers/Counter.provider';
import { counterFractionDigits } from '@/components/Counter/utilities/util';
import React from 'react';
import type { CounterCountProps } from '@/components/Counter/components/CounterCount';
import type { CounterFlipProps } from '@/components/Counter/components/CounterFlip';
import type { CSSProperties, Ref } from 'react';
import type { PropsOf } from '@/types/props-of';

export type CounterProps<C = 'span'> = {
  as?: C;
  ref?: Ref<any>;
  value: number;
  animation?: CounterAnimation | `${CounterAnimation}`;
  children?: never;
  className?: string;
  style?: CSSProperties;
} & Omit<
  PropsOf<C>,
  'as' | 'ref' | 'children' | 'value' | 'className' | 'style'
>;

export function Counter<C = 'span'>({
  value,
  animation = COUNTER_DEFAULT_ANIMATION,
  as,
  ref,
  className,
  style,
  ...rest
}: CounterProps<C>) {
  const maximumFractionDigits = counterFractionDigits(value);
  const isFlip = animation === CounterAnimation.Flip;
  const shared = {
    as,
    ref,
    className,
    style,
    ...rest,
  };

  return (
    <CounterProvider
      value={value}
      animation={animation}
      maximumFractionDigits={maximumFractionDigits}
    >
      {isFlip ? (
        <CounterFlip {...(shared as CounterFlipProps<C>)} />
      ) : (
        <CounterCount {...(shared as CounterCountProps<C>)} />
      )}
    </CounterProvider>
  );
}

