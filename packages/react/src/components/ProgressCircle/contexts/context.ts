import { ProgressCircleContextProps } from '@/components/ProgressCircle/contexts/context.interface';
import { createContext } from 'react';

export const ProgressCircleContext =
  createContext<ProgressCircleContextProps | null>(null);
