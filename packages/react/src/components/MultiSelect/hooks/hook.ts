import type { UseMultiSelectProps } from '@/components/MultiSelect/hooks/hook.interface';
import { MultiSelectContext } from '@/components/MultiSelect/contexts/context';
import { useContext } from 'react';

export function useMultiSelect(): UseMultiSelectProps {
  const context = useContext(MultiSelectContext);

  if (!context) {
    throw new Error('useMultiSelect must be used within <MultiSelectProvider>');
  }

  return context;
}
