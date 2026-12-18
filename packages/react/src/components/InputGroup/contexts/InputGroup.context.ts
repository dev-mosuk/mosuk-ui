export type InputGroupContextProps = {
  setPrefixWidth: (width: number) => void;
  setPostfixWidth: (width: number) => void;
};

import { createContext } from 'react';

export const InputGroupContext = createContext<InputGroupContextProps | null>(null);
