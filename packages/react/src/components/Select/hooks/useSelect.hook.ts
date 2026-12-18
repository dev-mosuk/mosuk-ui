import type { SelectContextProps } from '@/components/Select/contexts/Select.context';
import { SelectContext } from '@/components/Select/contexts/Select.context';
import { useContext } from 'react';

export type UseSelectProps = SelectContextProps;

export function useSelect(): UseSelectProps {
  const context = useContext(SelectContext);

  if (!context) {
    throw new Error('useSelect must be used within <Select>');
  }

  return context;
}
