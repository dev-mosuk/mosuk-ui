import type { ListBoxItemContextProps } from '@/components/list-box/.partials/contexts/item/context.interface';
import { createContext } from 'react';

export const ListBoxItemContext = createContext<ListBoxItemContextProps | null>(
  null,
);
