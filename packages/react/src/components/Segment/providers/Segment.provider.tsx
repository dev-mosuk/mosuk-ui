'use client';

import {
  SegmentContext,
  type SegmentContextProps,
} from '@/components/Segment/contexts/Segment.context';
import React, { useMemo, type ReactNode } from 'react';

export interface SegmentProviderProps extends SegmentContextProps {
  children?: ReactNode;
}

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