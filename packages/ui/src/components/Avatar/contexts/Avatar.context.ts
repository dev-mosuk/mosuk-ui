import { createContext } from 'react';

export type AvatarLoadStatus = 'idle' | 'loading' | 'loaded' | 'error';

export type AvatarContextProps = {
  status: AvatarLoadStatus;
  setStatus: (status: AvatarLoadStatus) => void;
};

export const AvatarContext = createContext<AvatarContextProps | null>(null);

