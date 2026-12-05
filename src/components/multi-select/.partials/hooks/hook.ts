import type { UseMultiSelectProps } from '@/components/multi-select/.partials/hooks/hook.interface';
import { MultiSelectContext } from '@/components/multi-select/.partials/contexts/context';
import { useContext } from 'react';

export function useMultiSelect(): UseMultiSelectProps {
  const context = useContext(MultiSelectContext);

  if (!context) {
    throw new Error('useMultiSelect must be used within <MultiSelectProvider>');
  }

  return context;
}
