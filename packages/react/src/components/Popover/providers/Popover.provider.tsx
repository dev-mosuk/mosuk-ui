import {
  PopoverContext,
  type PopoverContextProps,
} from '@/components/Popover/contexts/Popover.context';
import React, { type ReactNode, useMemo } from 'react';

export type PopoverProviderProps = PopoverContextProps & {
  children?: ReactNode;
};

export function PopoverProvider({
  children,
  keepMounted,
  container,
}: PopoverProviderProps) {
  const value = useMemo(
    () => ({
      keepMounted,
      container,
    }),
    [keepMounted, container],
  );

  return (
    <PopoverContext.Provider value={value}>
      {children}
    </PopoverContext.Provider>
  );
}