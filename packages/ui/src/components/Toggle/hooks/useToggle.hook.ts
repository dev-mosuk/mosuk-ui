import {
  ToggleContext,
  type ToggleContextProps,
} from '@/components/Toggle/contexts/Toggle.context';
import { useContext } from 'react';

export type UseToggleProps = ToggleContextProps;

export function useToggle(): UseToggleProps {
  const context = useContext(ToggleContext);

  if (!context) {
    throw new Error('useToggle must be used within Toggle');
  }

  return context;
}
