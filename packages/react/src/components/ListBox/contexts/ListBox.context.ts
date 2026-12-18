import type {
  ListBoxMode,
  ListBoxVariant,
} from '@/components/ListBox/enums/ListBox.enums';
import { createContext } from 'react';

export type ListBoxItemMatch = {
  id: string;
  textValue: string;
};

export interface ListBoxItemRegistration {
  id: string;
  textValue: string;
  isDisabled: boolean;
}

export interface ListBoxContextProps {
  mode: ListBoxMode | `${ListBoxMode}`;
  variant: ListBoxVariant | `${ListBoxVariant}`;
  selected: string[];
  highlightedId: string | null;
  registerItem: (item: ListBoxItemRegistration) => void;
  unregisterItem: (id: string) => void;
  setHighlightedId: (id: string | null) => void;
  select: (id: string) => void;
  onAction?: (id: string) => void;
  getItem: (id: string) => ListBoxItemRegistration | undefined;
  getItems: () => Map<string, ListBoxItemRegistration>;
  matches?: (item: ListBoxItemMatch) => boolean;
  onItemRegister?: (item: ListBoxItemMatch) => void;
}

export const ListBoxContext = createContext<ListBoxContextProps | null>(null);