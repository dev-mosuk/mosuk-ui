'use client';

import { ToggleContext } from '@/components/Toggle/contexts/context';
import type { ToggleProviderProps } from '@/components/Toggle/providers/provider.interface';
import React, { useMemo } from 'react';

export function ToggleProvider({ children, size }: ToggleProviderProps) {
  const value = useMemo(() => ({ size }), [size]);

  return (
    <ToggleContext.Provider value={value}>{children}</ToggleContext.Provider>
  );
}
