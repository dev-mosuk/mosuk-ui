import { createContext } from 'react';

export type ColorFieldGroupContextValue = Record<string, never>;

export const ColorFieldGroupContext =
  createContext<ColorFieldGroupContextValue>({});
