import type { MultiSelectContextProps } from '@/components/MultiSelect/contexts/MultiSelect.context';
import { MultiSelectContext } from '@/components/MultiSelect/contexts/MultiSelect.context';
import { useContext } from 'react';

export type UseMultiSelectProps = MultiSelectContextProps;

export function useMultiSelect(): UseMultiSelectProps {
  const context = useContext(MultiSelectContext);

  if (!context) {
    throw new Error('useMultiSelect must be used within <MultiSelectProvider>');
  }

  return context;
}
