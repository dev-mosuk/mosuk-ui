'use client';

import type { CounterProps } from '@/components/Counter/components/component.interface';
import { CounterCount } from '@/components/Counter/components/count/component';
import type { CounterCountProps } from '@/components/Counter/components/count/component.interface';
import { CounterFlip } from '@/components/Counter/components/flip/component';
import type { CounterFlipProps } from '@/components/Counter/components/flip/component.interface';
import { COUNTER_DEFAULT_ANIMATION } from '@/components/Counter/constants/component.constants';
import { CounterAnimation } from '@/components/Counter/enums/component.enums';
import { CounterProvider } from '@/components/Counter/providers/provider';
import { counterFractionDigits } from '@/components/Counter/utilities/util';
import React from 'react';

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
