import { createContext } from 'react';

export interface ToggleContextProps {
  size?: number;
}

export const ToggleContext = createContext<ToggleContextProps | null>(null);