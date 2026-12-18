import type { ListBoxContextProps } from '@/components/ListBox/contexts/context.interface';
import type { ReactNode } from 'react';

export interface ListBoxProviderProps extends ListBoxContextProps {
  children?: ReactNode;
}
