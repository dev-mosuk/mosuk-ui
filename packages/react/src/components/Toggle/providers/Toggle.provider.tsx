'use client';

import {
  ToggleContext,
  type ToggleContextProps,
} from '@/components/Toggle/contexts/Toggle.context';
import React, { useMemo, type ReactNode } from 'react';

export interface ToggleProviderProps extends ToggleContextProps {
  children?: ReactNode;
}

export function ToggleProvider({ children, size }: ToggleProviderProps) {
  const value = useMemo(() => ({ size }), [size]);

  return (
    <ToggleContext.Provider value={value}>{children}</ToggleContext.Provider>
  );
}