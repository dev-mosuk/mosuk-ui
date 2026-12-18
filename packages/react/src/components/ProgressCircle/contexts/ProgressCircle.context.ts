import { createContext } from 'react';

export type ProgressCircleContextProps = {
  percent: number;
  isLoading: boolean;
};

export const ProgressCircleContext =
  createContext<ProgressCircleContextProps | null>(null);

