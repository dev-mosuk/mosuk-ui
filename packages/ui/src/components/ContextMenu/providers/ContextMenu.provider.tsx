'use client';

import {
  ContextMenuContext,
  type ContextMenuContextProps,
} from '@/components/ContextMenu/contexts/ContextMenu.context';
import React, { type ReactNode, useMemo } from 'react';

export type ContextMenuProviderProps = ContextMenuContextProps & {
  children?: ReactNode;
};

export function ContextMenuProvider({
  children,
  keepMounted,
  container,
}: ContextMenuProviderProps) {
  const value = useMemo(
    () => ({
      keepMounted,
      container,
    }),
    [keepMounted, container],
  );

  return (
    <ContextMenuContext.Provider value={value}>
      {children}
    </ContextMenuContext.Provider>
  );
}