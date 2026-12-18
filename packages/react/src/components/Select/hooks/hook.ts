import type { UseSelectProps } from '@/components/Select/hooks/hook.interface';
import { SelectContext } from '@/components/Select/contexts/context';
import { useContext } from 'react';

export function useSelect(): UseSelectProps {
  const context = useContext(SelectContext);

  if (!context) {
    throw new Error('useSelect must be used within <Select>');
  }

  return context;
}
