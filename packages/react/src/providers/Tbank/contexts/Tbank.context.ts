import { createContext } from 'react';

export type TBankContextProps = {
  integration: any | null;
  isLoading: boolean;
  error: string | null;
};

export const TBankContext = createContext<TBankContextProps | null>(null);