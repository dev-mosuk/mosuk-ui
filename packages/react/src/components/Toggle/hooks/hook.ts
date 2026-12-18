import type { UseToggleProps } from '@/components/Toggle/hooks/hook.interface';
import { ToggleContext } from '@/components/Toggle/contexts/context';
import { useContext } from 'react';

export function useToggle(): UseToggleProps {
  const context = useContext(ToggleContext);

  if (!context) {
    throw new Error('useToggle must be used within Toggle');
  }

  return context;
}
