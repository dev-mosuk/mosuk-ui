import { createContext } from 'react';

export interface ListBoxItemContextProps {
  id: string;
  isSelected: boolean;
}

export const ListBoxItemContext =
  createContext<ListBoxItemContextProps | null>(null);