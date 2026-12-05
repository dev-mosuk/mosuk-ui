import type { PopoverContextProps } from '@/components/popover/.partials/contexts/context.interface';
import type { ReactNode } from 'react';

export interface PopoverProviderProps extends PopoverContextProps {
  children?: ReactNode;
}
