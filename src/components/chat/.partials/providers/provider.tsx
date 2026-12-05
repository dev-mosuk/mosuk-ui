'use client';

import { ChatContext } from '@/components/chat/.partials/contexts/context';
import type { ChatProviderProps } from '@/components/chat/.partials/providers/provider.interface';
import React, { useMemo } from 'react';

export function ChatProvider({
  children,
  value,
  setValue,
  submit,
  insertChip,
  removeChip,
  registerEditor,
  renderChip,
  isDisabled,
  isPending,
  canSubmit,
  stop,
  focus,
}: ChatProviderProps) {
  const contextValue = useMemo(
    () => ({
      value,
      setValue,
      submit,
      insertChip,
      removeChip,
      registerEditor,
      renderChip,
      isDisabled,
      isPending,
      canSubmit,
      stop,
      focus,
    }),
    [
      value,
      setValue,
      submit,
      insertChip,
      removeChip,
      registerEditor,
      renderChip,
      isDisabled,
      isPending,
      canSubmit,
      stop,
      focus,
    ],
  );

  return (
    <ChatContext.Provider value={contextValue}>{children}</ChatContext.Provider>
  );
}
