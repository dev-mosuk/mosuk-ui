import { DialogContext } from '@/components/Dialog/contexts/Dialog.context';
import React, { useMemo } from 'react';

import type { DialogContextProps } from '@/components/Dialog/contexts/Dialog.context';
import type { ReactNode } from 'react';

export interface DialogProviderProps extends DialogContextProps {
  children?: ReactNode;
}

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
