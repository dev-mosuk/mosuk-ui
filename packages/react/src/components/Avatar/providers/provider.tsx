'use client';

import { AvatarContext } from '@/components/Avatar/contexts/context';
import type { AvatarLoadStatus } from '@/components/Avatar/contexts/context.interface';
import type { AvatarProviderProps } from '@/components/Avatar/providers/provider.interface';
import React, { useMemo, useState } from 'react';

export function AvatarProvider({ children }: AvatarProviderProps) {
  const [status, setStatus] = useState<AvatarLoadStatus>('idle');

  const value = useMemo(
    () => ({
      status,
      setStatus,
    }),
    [status],
  );

  return (
    <AvatarContext.Provider value={value}>{children}</AvatarContext.Provider>
  );
}
