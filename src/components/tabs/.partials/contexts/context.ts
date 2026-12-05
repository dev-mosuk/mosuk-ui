import type { TabsContextProps } from '@/components/tabs/.partials/contexts/context.interface';
import { createContext } from 'react';

export const TabsContext = createContext<TabsContextProps | null>(null);
