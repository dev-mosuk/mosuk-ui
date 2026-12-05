'use client';

import { SegmentContext } from '@/components/segment/.partials/contexts/context';
import type { SegmentProviderProps } from '@/components/segment/.partials/providers/provider.interface';
import React, { useMemo } from 'react';

export function SegmentProvider({
  children,
  size,
  orientation,
}: SegmentProviderProps) {
  const value = useMemo(
    () => ({ size, orientation }),
    [size, orientation],
  );

  return (
    <SegmentContext.Provider value={value}>{children}</SegmentContext.Provider>
  );
}
