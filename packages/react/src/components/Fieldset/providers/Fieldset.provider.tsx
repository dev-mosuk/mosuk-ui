'use client';
import { FieldsetContext } from '@/components/Fieldset/contexts/Fieldset.context';
import React, { useState } from 'react';

import { ReactNode } from 'react';

export type FieldsetProviderProps = {
  children?: ReactNode;
}

export const FieldsetProvider = ({ ...rest }: FieldsetProviderProps) => {
  const [ctxId, setCtxId] = useState<string>('');
  const [ctxName, setCtxName] = useState<string>('');

  return (
    <FieldsetContext.Provider
      value={{
        id: ctxId,
        setId: setCtxId,
        name: ctxName,
        setName: setCtxName,
      }}
    >
      {rest?.children}
    </FieldsetContext.Provider>
  );
};
