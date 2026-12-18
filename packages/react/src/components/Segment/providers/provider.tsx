'use client';

import { SegmentContext } from '@/components/Segment/contexts/context';
import type { SegmentProviderProps } from '@/components/Segment/providers/provider.interface';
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
