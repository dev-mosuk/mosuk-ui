import { ProgressCircleContext } from '@/components/ProgressCircle/contexts/ProgressCircle.context';
import { useContext } from 'react';
import type { ProgressCircleContextProps } from '@/components/ProgressCircle/contexts/ProgressCircle.context';

export type UseProgressCircleProps = ProgressCircleContextProps;

export function useProgressCircle(): UseProgressCircleProps {
  const context = useContext(ProgressCircleContext);

  if (!context) {
    throw new Error('useProgressCircle must be used within ProgressCircle');
  }

  return context;
}

