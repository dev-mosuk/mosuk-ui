'use client';

import { ChatContext } from '@/components/Chat/contexts/Chat.context';
import React, { useMemo } from 'react';
import type { ChatContextProps } from '@/components/Chat/contexts/Chat.context';
import type { ReactNode } from 'react';

export interface ChatProviderProps extends ChatContextProps {
  children?: ReactNode;
}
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
