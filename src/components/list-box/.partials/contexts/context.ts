import type { ListBoxContextProps } from '@/components/list-box/.partials/contexts/context.interface';
import { createContext } from 'react';

export const ListBoxContext = createContext<ListBoxContextProps | null>(null);
