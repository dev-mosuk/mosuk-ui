import type { TabsContextProps } from '@/components/Tabs/contexts/context.interface';
import { createContext } from 'react';

export const TabsContext = createContext<TabsContextProps | null>(null);
