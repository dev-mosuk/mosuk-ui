import type { DialogContextProps } from '@/components/Dialog/contexts/context.interface';
import type { ReactNode } from 'react';

export interface DialogProviderProps extends DialogContextProps {
  children?: ReactNode;
}
