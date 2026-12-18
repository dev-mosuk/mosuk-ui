export type UploadContextProps = {
  id: string;
};

import { createContext } from 'react';

export const UploadContext = createContext<UploadContextProps | null>(null);
