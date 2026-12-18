import { DialogContext } from '@/components/Dialog/contexts/context';
import type { DialogProviderProps } from '@/components/Dialog/providers/provider.interface';
import React, { useMemo } from 'react';

export function DialogProvider({
  children,
  keepMounted,
  container,
}: DialogProviderProps) {
  const value = useMemo(
    () => ({
      keepMounted,
      container,
    }),
    [keepMounted, container],
  );

  return (
    <DialogContext.Provider value={value}>{children}</DialogContext.Provider>
  );
}
