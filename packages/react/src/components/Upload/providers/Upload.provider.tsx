'use client';

import { UploadContext } from '@/components/Upload/contexts/Upload.context';
import React, { type ReactNode } from 'react';


export type UploadProviderProps = {
  id: string;
  children?: ReactNode;
}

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
