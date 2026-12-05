import { ProgressCircleContextProps } from '@/components/progress-circle/.partials/contexts/context.interface';
import { createContext } from 'react';

export const ProgressCircleContext =
  createContext<ProgressCircleContextProps | null>(null);
