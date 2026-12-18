'use client';

import { AvatarContext } from '@/components/Avatar/contexts/Avatar.context';
import React, { useMemo, useState } from 'react';
import type { AvatarLoadStatus } from '@/components/Avatar/contexts/Avatar.context';
import type { ReactNode } from 'react';

export type AvatarProviderProps = {
  children: ReactNode;
};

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

