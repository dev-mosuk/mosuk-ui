import type { ListBoxContextProps } from '@/components/ListBox/contexts/context.interface';
import { createContext } from 'react';

export const ListBoxContext = createContext<ListBoxContextProps | null>(null);
