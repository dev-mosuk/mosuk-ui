'use client';

import { COUNTER_LOCALE } from '@/components/Counter/constants/Counter.constant';
import { CounterContext } from '@/components/Counter/contexts/Counter.context';
import { counterFormatValue } from '@/components/Counter/utilities/util';
import React, { useMemo } from 'react';
import type { CounterAnimation } from '@/components/Counter/enums/Counter.enums';
import type { ReactNode } from 'react';

export interface CounterProviderProps {
  value: number;
  animation: CounterAnimation | `${CounterAnimation}`;
  maximumFractionDigits: number;
  children?: ReactNode;
}

export function CounterProvider({
  children,
  value,
  animation,
  maximumFractionDigits,
}: CounterProviderProps) {
  const formatValue = useMemo(
    () => (next: number) =>
      counterFormatValue(next, maximumFractionDigits, COUNTER_LOCALE),
    [maximumFractionDigits],
  );

  const contextValue = useMemo(
    () => ({
      value,
      animation,
      maximumFractionDigits,
      formatValue,
    }),
    [value, animation, maximumFractionDigits, formatValue],
  );

  return (
    <CounterContext.Provider value={contextValue}>
      {children}
    </CounterContext.Provider>
  );
}

