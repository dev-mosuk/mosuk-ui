'use client';

import { UploadContext } from '@/components/Upload/contexts/context';
import { UploadProviderProps } from '@/components/Upload/providers/provider.interface';
import React from 'react';

export const UploadProvider = ({ id, children }: UploadProviderProps) => {
  return (
    <UploadContext.Provider
      value={{
        id,
      }}
    >
      {children}
    </UploadContext.Provider>
  );
};
