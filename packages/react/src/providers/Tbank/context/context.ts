import { TBankContextProps } from '@/providers/Tbank/context/context.interface';
import { createContext } from 'react';

export const TBankContext = createContext<TBankContextProps | null>(null);
