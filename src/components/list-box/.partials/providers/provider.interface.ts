import type { ListBoxContextProps } from '@/components/list-box/.partials/contexts/context.interface';
import type { ReactNode } from 'react';

export interface ListBoxProviderProps extends ListBoxContextProps {
  children?: ReactNode;
}
