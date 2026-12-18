import type { ToggleContextProps } from '@/components/Toggle/contexts/context.interface';
import type { ReactNode } from 'react';

export interface ToggleProviderProps extends ToggleContextProps {
  children?: ReactNode;
}
