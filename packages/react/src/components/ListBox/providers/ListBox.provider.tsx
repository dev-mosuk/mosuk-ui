'use client';

import {
  ListBoxContext,
  type ListBoxContextProps,
} from '@/components/ListBox/contexts/ListBox.context';
import React, { useMemo, type ReactNode } from 'react';

export interface ListBoxProviderProps extends ListBoxContextProps {
  children?: ReactNode;
}

export function ListBoxProvider({
  children,
  mode,
  variant,
  selected,
  highlightedId,
  registerItem,
  unregisterItem,
  setHighlightedId,
  select,
  onAction,
  getItem,
  getItems,
  matches,
  onItemRegister,
}: ListBoxProviderProps) {
  const contextValue = useMemo(
    () => ({
      mode,
      variant,
      selected,
      highlightedId,
      registerItem,
      unregisterItem,
      setHighlightedId,
      select,
      onAction,
      getItem,
      getItems,
      matches,
      onItemRegister,
    }),
    [
      mode,
      variant,
      selected,
      highlightedId,
      registerItem,
      unregisterItem,
      setHighlightedId,
      select,
      onAction,
      getItem,
      getItems,
      matches,
      onItemRegister,
    ],
  );

  return (
    <ListBoxContext.Provider value={contextValue}>
      {children}
    </ListBoxContext.Provider>
  );
}